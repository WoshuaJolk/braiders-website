import Image from "next/image";
import { Bio } from "../components/bio";
import { Affiliations } from "../components/meet";
import { pageMetadata } from "../social";
import { experts } from "../team/people";

export const metadata = pageMetadata({
  path: "/experts",
  title: "Our Experts",
  description: "Meet the researchers and clinicians who have brought their expertise to BRAID’s conversation circles.",
  card: "experts",
  alt: "Meet our experts. Neighbors in conversation with a clinician in the Bronx.",
});

export default function ExpertsPage() {
  return (
    <div className="container interior people-page">
      <h1>Meet our experts.</h1>
      <p className="lead">Bringing science and community together.</p>
      <div className="about-copy page-copy">
        <p>
          Our clinicians, researchers, and guest speakers share their expertise through
          BRAID conversation circles, answering questions and engaging in meaningful
          dialogue with our community leaders.
        </p>
      </div>
      <section className="team-group experts-grid" aria-label="Experts">
        {experts.map(({ name, photo, expertise, affiliations, bio }) => (
          <article key={name} className="expert-card">
            <div className="expert-card-heading">
              <Image src={`/images/team/${photo}`} alt="" width={112} height={112} />
              <div>
                <h2>{name}</h2>
                <p className="expertise">{expertise}</p>
              </div>
            </div>
            <Affiliations items={affiliations} />
            {bio.length > 0 ? <Bio name={name} paragraphs={bio} /> : <p className="bio">Biography coming soon.</p>}
          </article>
        ))}
      </section>
    </div>
  );
}
