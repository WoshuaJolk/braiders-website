import { braiders, resourcesFor } from "../../content";
import { ResourceDetail } from "../../components/resource-detail";
import { resourceMetadata } from "../../social";
import { getDetails } from "./details";

type Props = PageProps<"/[braider]/[topic]">;

export function generateStaticParams() {
  return braiders.flatMap((person) =>
    resourcesFor(person).map(({ id: topic }) => ({ braider: person.id, topic })),
  );
}

export async function generateMetadata(props: Props) {
  return resourceMetadata(await getDetails(props));
}

export default async function BraiderResourcePage(props: Props) {
  const { person, resource } = await getDetails(props);
  return <ResourceDetail resource={resource} braider={person} />;
}
