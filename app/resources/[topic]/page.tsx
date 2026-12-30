import { notFound } from "next/navigation";
import { resources } from "../../content";
import { ResourceDetail } from "../../components/resource-detail";
import { resourceMetadata } from "../../social";

type Props = PageProps<"/resources/[topic]">;

export function generateStaticParams() {
  return resources.map(({ id }) => ({ topic: id }));
}

async function getResource({ params }: Props) {
  const { topic } = await params;
  return resources.find(({ id }) => id === topic) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return resourceMetadata({ resource: await getResource(props) });
}

export default async function ResourcePage(props: Props) {
  return <ResourceDetail resource={await getResource(props)} />;
}
