import { notFound } from "next/navigation";
import { braiders, resourcesFor } from "../../content";

export async function getDetails({ params }: { params: Promise<{ braider: string; topic: string }> }) {
  const { braider, topic } = await params;
  const person = braiders.find(({ id }) => braider === id);
  if (!person) notFound();
  const resource = resourcesFor(person).find(({ id }) => topic === id);
  if (!resource) notFound();
  return { person, resource };
}
