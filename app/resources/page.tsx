import { ResourceList } from "../components/resource-list";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/resources",
  title: "Community Resources",
  description: "Explore and share videos and infographics about clinical research, vaping, dementia, and genetic testing.",
  card: "resources",
  alt: "BRAID community resources. Neighbors in conversation with a clinician in the Bronx.",
});

export default function ResourcesPage() {
  return (
    <div className="container interior library">
      <h1>Community resources</h1>
      <p className="lead">Explore and share videos and infographics about clinical research, vaping, dementia, and genetic testing.</p>
      <ResourceList />
    </div>
  );
}
