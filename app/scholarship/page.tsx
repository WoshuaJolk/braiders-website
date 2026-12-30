import { pageMetadata } from "../social";
import { publications } from "./publications";
import { Scholarship } from "./scholarship";

export const metadata = pageMetadata({
  path: "/scholarship",
  title: "Scholarship",
  description: "Read published papers about the BRAID model and our work with communities in the Bronx.",
  card: "scholarship",
  alt: "BRAID scholarship. Neighbors in conversation with a clinician in the Bronx.",
});

export default function ScholarshipPage() {
  return <Scholarship publications={publications} />;
}
