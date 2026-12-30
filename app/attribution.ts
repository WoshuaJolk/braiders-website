import { braiders, legacyBraider, resourcePath, resources, resourcesFor, sharePath } from "./content";

type Page = {
  source: "site" | "profile" | "shared" | "legacy" | "library";
  braider_id?: string;
  resource_id?: string;
};

const pages = new Map<string, Page>();
for (const path of ["/", "/old-home", "/braiders", "/model", "/team", "/experts", "/scholarship", "/tutorial", "/contact"]) pages.set(path, { source: "site" });
pages.set("/resources", { source: "library" });
for (const { id } of resources) {
  pages.set(resourcePath(id), { source: "library", resource_id: id });
}

for (const person of braiders) {
  const braider_id = person.id;
  pages.set(`/${braider_id}`, { source: "profile", braider_id });
  for (const { id } of resourcesFor(person)) {
    const fields = { braider_id, resource_id: id };
    pages.set(resourcePath(id, person), { ...fields, source: "profile" });
    pages.set(sharePath(id, braider_id), { ...fields, source: "shared" });
  }
}

// Never infer a BRAIDer from a previous visit, an unrelated campaign, or an arbitrary URL.
export function pageContext(path: string, legacyId?: string): Page | undefined {
  const page = pages.get(path);
  if (page?.source === "library" && page.resource_id && legacyId &&
      braiders.some(({ id }) => id === legacyId)) {
    return { ...page, braider_id: legacyId, source: "legacy" };
  }
  return page;
}

export function attribution(url: URL) {
  const path = url.pathname;
  const legacyId = legacyBraider(url.searchParams.get("utm_source"));
  const page = pageContext(path, legacyId);
  return { path, page, legacyId: page?.source === "legacy" ? legacyId : undefined };
}
