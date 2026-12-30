import { pageContext } from "../../attribution";
import { resources } from "../../content";

const visitId = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

// Resolve every field against the site catalogue again at the server boundary.
export function measurements(payload: unknown) {
  if (!payload || typeof payload !== "object") return;
  const { action, path, legacyId, resourceId, visit } = payload as Record<string, unknown>;
  if (typeof path !== "string" || typeof visit !== "string" || !visitId.test(visit)) return;
  const page = pageContext(path, typeof legacyId === "string" ? legacyId : undefined);
  if (!page) return;

  const properties = {
    ...page,
    $session_id: visit,
    $pathname: path,
  };
  const events: string[] = [];
  switch (action) {
    case "view":
      events.push("$pageview");
      if (page.resource_id) {
        events.push(page.source === "shared" ? "shared_link_opened" : "resource_opened");
      } else if (page.braider_id) {
        events.push("profile_viewed");
      }
      break;
    case "link_copied":
    case "text_started":
    case "email_started":
      if (typeof resourceId !== "string" || !resources.some(({ id }) => id === resourceId)) return;
      if (page.resource_id && page.resource_id !== resourceId) return;
      if (!page.resource_id && !page.braider_id && path !== "/resources") return;
      properties.resource_id = resourceId;
      events.push(action);
      break;
    case "video_started":
    case "video_completed":
      if (!resources.some(({ id, kind }) => id === page.resource_id && kind === "Video")) return;
      events.push(action);
      break;
    case "resource_external_clicked":
      if (!page.resource_id) return;
      events.push(action);
      break;
    default:
      return;
  }
  return events.map((event) => ({
    distinctId: visit,
    event,
    properties,
    options: { process_person_profile: false },
  }));
}
