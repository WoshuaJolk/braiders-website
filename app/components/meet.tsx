import Image from "next/image";
import type { CSSProperties } from "react";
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
  braiderPortrait?: boolean;
};

// Individual focal points keep each face centered within the circular crop.
const portraitStyles: Record<string, CSSProperties> = {
  "ingrid-peart.png": { objectPosition: "50% 12%" },
  "sybil-francis.jpg": { objectPosition: "50% 52%" },
  "carlos-tejeda.png": { transform: "scale(1.42)", transformOrigin: "20% 15%" },
  "liz-marcia-auguiste-studio.jpg": { transform: "scale(1.12)", transformOrigin: "left top" },
  "tomara-forest.jpg": { transform: "scale(1.12)", transformOrigin: "right 45%" },
};

export function BraiderPortrait({ photo, size = 168, eager = false }: { photo: string; size?: number; eager?: boolean }) {
  const filename = photo.split("/").pop() ?? "";
  return (
    <span className="braider-portrait">
      <Image src={photo} alt="" width={size} height={size} loading={eager ? "eager" : "lazy"} style={portraitStyles[filename]} />
    </span>
  );
}

export function Affiliations({ items }: { items: Affiliation[] }) {
  if (!items.length) return null;
  return (
    <ul className="affiliations">
      {items.map(({ place, role }) => <li key={place} className={place ? undefined : "role-only"}><strong>{role}</strong>{place && ` ${place}`}</li>)}
    </ul>
  );
}

export function Meet({ name, photo, affiliations, bio, resources, braiderPortrait }: Props) {
  return (
    <article className="meet">
      {braiderPortrait ? <BraiderPortrait photo={photo} /> : <Image src={photo} alt="" width={168} height={168} />}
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
