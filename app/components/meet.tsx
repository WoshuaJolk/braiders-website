import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Affiliation } from "../content";
import { Bio } from "./bio";

type Props = {
  name: string;
  photo: string;
  affiliations: Affiliation[];
  bio: string[];
  resources?: string;
};

export function Affiliations({ items }: { items: Affiliation[] }) {
  if (!items.length) return null;
  return (
    <ul className="affiliations">
      {items.map(({ place, role }) => <li key={place} className={place ? undefined : "role-only"}><strong>{role}</strong>{place && ` ${place}`}</li>)}
    </ul>
  );
}

export function Meet({ name, photo, affiliations, bio, resources }: Props) {
  return (
    <article className="meet">
      <Image src={photo} alt="" width={168} height={168} />
      <div>
        <h3>{name}</h3>
        <Affiliations items={affiliations} />
        {bio.length > 0 ? <Bio name={name} paragraphs={bio} /> : <p className="bio">Biography coming soon.</p>}
        {resources && (
          <Link className="text-link" href={resources}>
            See resources<span className="visually-hidden"> from {name}</span> <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </article>
  );
}
