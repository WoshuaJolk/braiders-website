import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { braiders, fullName } from "../content";
import { Bio } from "../components/bio";
import { Affiliations } from "../components/meet";
import { ResourceList } from "../components/resource-list";
import { pageMetadata } from "../social";

type Props = PageProps<"/[braider]">;

export function generateStaticParams() {
  return braiders.map(({ id }) => ({ braider: id }));
}

async function getBraider({ params }: Props) {
  const { braider } = await params;
  return braiders.find(({ id }) => id === braider) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const person = await getBraider(props);
  const { name, id, listed } = person;
  const metadata = pageMetadata({
    path: `/${id}`,
    title: `${name}’s Resources`,
    description: `Explore and share community health resources from ${name}.`,
    card: id,
    alt: person.photo ? `Community resources from ${name}, pictured beside the BRAID logo.` : `Community resources from ${name}`,
  });
  if (!listed) metadata.robots = { index: false };
  return metadata;
}

export default async function ProfilePage(props: Props) {
  const person = await getBraider(props);
  const introduced = Boolean(person.photo || person.bio.length);
  if (!introduced) {
    return (
      <div className="container interior library">
        <h1>{person.name}’s resources</h1>
        <ResourceList braider={person} />
      </div>
    );
  }
  return (
    <div className="container interior profile">
      {person.listed && <Link href="/braiders" className="back-link"><ArrowLeft size={18} /> All BRAIDers</Link>}
      <div className="profile-columns">
        <div className="profile-intro">
          {person.photo && (
            <Image src={`/images/leaders/${person.photo}`} alt="" loading="eager" height={148} width={148} />
          )}
          <div>
            <h1>{fullName(person)}</h1>
            <Affiliations items={person.affiliations} />
          </div>
          {person.bio.length > 0 && <Bio name={person.name} paragraphs={person.bio} />}
        </div>
        <ResourceList braider={person} title="Resources to share" />
      </div>
    </div>
  );
}
