import { strict as assert } from "node:assert";
import { existsSync } from "node:fs";
import test from "node:test";
import { braiders, resources, resourcePath, resourcesFor, sharePath } from "../app/content";
import sitemap from "../app/sitemap";
import { resourceMetadata, site } from "../app/social";
import { experts, facilitators, leaders, students } from "../app/team/people";

test("previews retain the BRAIDer and the distinction between profile and shared links", () => {
  for (const person of braiders) {
    for (const resource of resourcesFor(person)) {
      for (const shared of [false, true]) {
        const page = resourceMetadata({ person, resource, shared });
        const path = shared ? sharePath(resource.id, person.id) : resourcePath(resource.id, person);
        assert.equal(page.openGraph?.url, path);
        assert.equal(page.alternates?.canonical, path);
        assert.ok(page.description?.includes(person.name));
        assert.deepEqual(page.robots, { index: false });
        assert.deepEqual(page.openGraph?.images, page.twitter?.images);
      }
    }
  }
});

test("each page and personalized resource has a static card, only public pages appear in the sitemap", () => {
  const pages = ["resources", "braiders", "model", "team", "experts", "scholarship", "tutorial", "contact"];
  const ids = ["home", ...pages, ...resources.map(r => r.id)];
  const paths = ["/", ...pages.map(id => "/" + id), ...resources.map(r => resourcePath(r.id))];
  for (const person of braiders) {
    if (person.listed) paths.push("/" + person.id);
    ids.push(person.id, ...resourcesFor(person).map(r => person.id + "-" + r.id));
  }
  const expected = paths.map(path => site + path).sort();
  assert.deepEqual(sitemap().map(entry => entry.url).sort(), expected);
  for (const id of ids) assert.ok(existsSync(`public/og/${id}.jpg`), `Run npm run cards to generate ${id}`);
});

test("every image named in the content exists", () => {
  const images = [
    ...resources.flatMap(({ id, images = [] }) => [
      `/images/resources/${id}.png`, ...images.flatMap(({ pages }) => pages.map(({ src }) => src)),
    ]),
    ...braiders.flatMap(({ photo }) => photo ? `/images/leaders/${photo}` : []),
    ...[...leaders, ...facilitators, ...experts].map(({ photo }) => `/images/team/${photo}`),
    ...students.map(({ name }) => `/images/team/${name.toLowerCase().replace(" ", "-")}.jpg`),
  ];
  for (const image of images) assert.ok(existsSync("public" + image), image);
});
