import type { Metadata } from "next";
import { type Braider, introduction, resourcePath, type Resource, sharePath } from "./content";

export const site = "https://braiders.org";

type Page = {
  path: string;
  title: string;
  description: string;
  card: string;
  alt: string;
};

export function pageMetadata({ path, title, description, card, alt }: Page): Metadata {
  const socialTitle = path === "/" ? title : `${title} | BRAID`;
  const image = { url: `/og/${card}.jpg`, alt, width: 1200, height: 630, type: "image/jpeg" };
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "BRAID",
      locale: "en_US",
      url: path,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}

export const homeMetadata = pageMetadata({
  path: "/",
  title: "BRAID | Bridging Research, Accurate Information, & Dialogue",
  description: introduction,
  card: "home",
  alt: "Help your community thrive. Neighbors in conversation with a clinician in the Bronx.",
});

type ResourcePage = {
  resource: Resource;
  person?: Braider;
  shared?: boolean;
};

export function resourceMetadata({ resource, person, shared }: ResourcePage): Metadata {
  const { title, id, description } = resource;
  // Keep the exact attributed URL when a messaging app re-shares the preview.
  const path = shared ? sharePath(id, person?.id) : resourcePath(id, person);
  const metadata = pageMetadata({
    path,
    title,
    description: person ? `From ${person.name}. ${description}` : description,
    card: person ? `${person.id}-${id}` : id,
    alt: person ? `${title} — From ${person.name}` : `${title} — BRAID community resources`,
  });
  if (person) metadata.robots = { index: false };
  return metadata;
}
