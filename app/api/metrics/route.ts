import { PostHog } from "posthog-node";
import { measurements } from "./events";

let client: PostHog | undefined;

export async function POST(request: Request) {
  const headers = request.headers;
  const origin = headers.get("origin");
  const host = headers.get("host");
  if (!host || !origin || (origin !== `https://${host}` && origin !== `http://${host}`) ||
      (headers.has("sec-fetch-site") && headers.get("sec-fetch-site") !== "same-origin")) {
    return new Response(null, { status: 403 });
  }
  if (headers.get("dnt") === "1" || headers.get("sec-gpc") === "1") {
    return new Response(null, { status: 204 });
  }
  const length = Number(headers.get("content-length"));
  if (headers.get("content-type") !== "application/json" || !(length > 0 && length <= 512)) {
    return new Response(null, { status: 400 });
  }
  const events = measurements(await request.json().catch(() => null));
  if (!events) return new Response(null, { status: 400 });

  const token = process.env.POSTHOG_PROJECT_TOKEN;
  if (process.env.NODE_ENV !== "production" || /^(localhost|127\.0\.0\.1|\[::1\])(:|$)/i.test(host) ||
      (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")) {
    return new Response(null, { status: 204 });
  }
  if (!token?.startsWith("phc_")) {
    console.warn("Missing PostHog project token");
    return new Response(null, { status: 503 });
  }
  try {
    const posthog = client ??= new PostHog(token, {
      host: "https://us.i.posthog.com",
      disableGeoip: true,
      enableExceptionAutocapture: false,
      requestTimeout: 3000,
      fetchRetryCount: 1,
    });
    await Promise.all(events.map((event) => posthog.captureImmediate({
      ...event,
      properties: {
        ...event.properties,
        $current_url: origin + event.properties.$pathname,
        $host: host,
      },
    })));
    return new Response(null, { status: 204 });
  } catch {
    console.warn("PostHog capture failed");
    return new Response(null, { status: 502 });
  }
}
