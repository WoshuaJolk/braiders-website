import { Meet } from "../components/meet";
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
    <div className="container interior">
      <h1>Meet our experts.</h1>
      <p className="lead">Introducing our experienced guest speakers.</p>
      <div className="about-copy page-copy">
        <p>
          Researchers, clinicians, and more have brought their expertise to our conversation
          circles. Coming from a diverse array of careers, our experts contribute their
          experience, knowledge, and support to the BRAID community.
        </p>
        <p>
          Our wide variety of invited guests provide our BRAIDers with reassurance and support.
          With their guidance, BRAIDers are able to have their questions answered and partake in
          informed dialogue to support their eventual role as trusted messengers.
        </p>
      </div>
      <section className="team-group" aria-label="Experts">
        <div className="people">
          {experts.map(({ photo, ...person }) => (
            <Meet key={person.name} {...person} photo={`/images/team/${photo}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
