import { strict as assert } from "node:assert";
import test from "node:test";
import { PostHog } from "posthog-node";
import { attribution } from "../app/attribution";
import { braiders, resourcePath, resourcesFor, sharePath } from "../app/content";
import { measurements } from "../app/api/metrics/events";
import { POST } from "../app/api/metrics/route";

const visit = crypto.randomUUID();
const site = "https://www.braiders.org";

function events(path: string, action = "view", resourceId?: string) {
  const location = attribution(new URL(path, site));
  return measurements({ visit, action, resourceId, path: location.path, legacyId: location.legacyId });
}

test("profile visits, internal resource views and shared opens stay distinct", () => {
  for (const person of braiders) {
    const profile = "/" + person.id;
    assert.equal(events(profile)?.[1].event, "profile_viewed");
    for (const { id } of resourcesFor(person)) {
      const direct = resourcePath(id, person);
      const shared = sharePath(id, person.id);
      assert.equal(direct, profile + "/" + id);
      assert.equal(shared, "/s" + direct);
      assert.deepEqual(events(direct)?.map(e => e.event), ["$pageview", "resource_opened"]);
      assert.deepEqual(events(shared)?.map(e => e.event), ["$pageview", "shared_link_opened"]);
      for (const path of [profile, direct, shared]) {
        const copy = events(path + "?utm_source=jdavila", "link_copied", id)?.[0];
        assert.equal(copy?.properties.braider_id, person.id);
        assert.equal(copy?.properties.resource_id, id);
        assert.equal(sharePath(id, copy?.properties.braider_id), shared);
      }
    }
  }
});

test("legacy campaigns resolve to allowlisted IDs without republishing query strings", () => {
  for (const person of braiders) {
    const path = "/resources/research?utm_source=" + person.source + "&private=secret";
    const legacy = events(path, "video_started")?.[0];
    assert.equal(legacy?.properties.braider_id, person.id);
    assert.equal(legacy?.properties.source, "legacy");
    assert.doesNotMatch(JSON.stringify(legacy), /secret|utm_source/);
  }
  assert.equal(events("/resources/research?utm_source=ip0001")?.[0].properties.braider_id, "ip001");
  assert.equal(events("/resources/research?utm_source=1dw000ct")?.[0].properties.braider_id, "dw000");
  assert.equal(events("/resources/irb?utm_source=untrusted")?.[0].properties.braider_id, undefined);
  assert.equal(events("/resources/irb")?.[0].properties.braider_id, undefined);
});

test("only valid routes and actions are measured", () => {
  assert.equal(events("/s/dw000/irb", "video_completed")?.[0].properties.source, "shared");
  assert.equal(events("/jd003/irb", "video_started")?.[0].properties.source, "profile");
  assert.equal(events("/resources/trials", "resource_external_clicked")?.[0].properties.resource_id, "trials");
  assert.equal(events("/resources/trials", "video_started"), undefined);
  assert.equal(events("/resources/garifuna-community-psa", "video_started")?.[0].event, "video_started");
  assert.equal(events("/nf012/research"), undefined);
  assert.equal(events("/dw000", "video_completed"), undefined);
  assert.equal(events("/s/invalid/irb"), undefined);
  assert.equal(events("/s/ip001/invalid"), undefined);
  assert.equal(events("/ct002/irb", "link_copied", "trials"), undefined);
  for (const action of ["text_started", "email_started"]) {
    const [event] = events("/ct002", action, "irb") ?? [];
    assert.equal(event?.event, action);
    assert.equal(event?.properties.braider_id, "ct002");
  }
  assert.equal(events("/", "$identify"), undefined);
  assert.equal(measurements({ visit: "arbitrary", action: "view", path: "/" }), undefined);
});

test("the collector drops unauthorized fields, opt-outs, cross-site requests and development traffic", async (t) => {
  const production = { ...process.env, NODE_ENV: "production" as const, VERCEL_ENV: "production", POSTHOG_PROJECT_TOKEN: "phc_testing" };
  const previous = process.env;
  process.env = production;
  t.after(() => { process.env = previous; });
  const mock = t.mock.method(PostHog.prototype, "captureImmediate", async () => {});
  const body = JSON.stringify({ visit, path: "/s/ip001/irb", action: "view", name: "secret" });
  function send(extra: Record<string, string> = {}) {
    return POST(new Request(site + "/api/metrics", {
      method: "POST", body,
      headers: {
        host: "www.braiders.org", origin: site, "content-type": "application/json",
        "content-length": String(body.length), ...extra,
      },
    }));
  }
  assert.equal((await send({ origin: "https://example.org" })).status, 403);
  assert.equal((await send({ "sec-gpc": "1" })).status, 204);
  assert.equal((await send({ dnt: "1" })).status, 204);
  assert.equal((await send({ host: "localhost:3062", origin: "http://localhost:3062" })).status, 204);
  assert.equal(mock.mock.callCount(), 0);
  assert.equal((await send({ "x-forwarded-for": "192.0.2.1", "user-agent": "secret" })).status, 204);
  assert.equal(mock.mock.callCount(), 2);
  for (const call of mock.mock.calls) {
    const [payload] = call.arguments;
    assert.equal(payload?.options?.process_person_profile, false);
    assert.equal(payload?.properties?.$current_url, site + "/s/ip001/irb");
    assert.doesNotMatch(JSON.stringify(payload), /secret|192\.0\.2\.1/);
  }
});
