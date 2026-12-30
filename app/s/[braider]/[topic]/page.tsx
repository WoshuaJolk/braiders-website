import { getDetails } from "../../../[braider]/[topic]/details";
import { resourceMetadata } from "../../../social";

// A shared link renders the same resource, preserving the original BRAIDer on re-share.
export { default, generateStaticParams } from "../../../[braider]/[topic]/page";

export async function generateMetadata(props: PageProps<"/s/[braider]/[topic]">) {
  return resourceMetadata({ ...await getDetails(props), shared: true });
}
