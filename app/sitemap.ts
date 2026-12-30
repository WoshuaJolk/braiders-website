import type { MetadataRoute } from "next";
import { listedBraiders, resourcePath, resources } from "./content";
import { site } from "./social";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/model", "/team", "/experts", "/scholarship", "/braiders", "/resources", "/tutorial", "/contact", "/events",
    ...listedBraiders.map(({ id }) => `/${id}`),
    ...resources.map(({ id }) => resourcePath(id)),
  ];
  return paths.map(path => ({ url: site + path }));
}
