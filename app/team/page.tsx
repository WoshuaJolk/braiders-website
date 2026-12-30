import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Meet } from "../components/meet";
import { PageIntro } from "../components/page-intro";
import { pageMetadata } from "../social";
import { facilitators, leaders, students } from "./people";

export const metadata = pageMetadata({
  path: "/team",
  title: "Our Team",
  description: "Meet the clinicians, scientists, community members, and students working together on BRAID.",
  card: "team",
  alt: "Meet our team. Neighbors in conversation with a clinician in the Bronx.",
});

const groups = [
  { title: "BRAID Team Leaders", people: leaders },
  { title: "BRAID Facilitators", people: facilitators },
];

export default function TeamPage() {
  return (
    <div className="container interior people-page">
      <PageIntro
        title="Meet our team."
        lead="An interdisciplinary group dedicated to partnering with the community"
        image={{ src: "/images/team/team.jpg", width: 1160, height: 791, alt: "Eight members of the BRAID team standing together by a large window" }}
      >
        <p>
          The BRAID team is comprised of clinicians, scientists, community members, and
          students, all working together to drive meaningful change. Our collective
          expertise and collaborative approach enable us to address pressing issues
          with innovative, community-focused solutions.
        </p>
        <Link href="/contact" className="button">Contact Us <ArrowRight size={20} /></Link>
      </PageIntro>
      {groups.map(({ title, people }) => (
        <section key={title} className="team-group">
          <h2>{title}</h2>
          <div className="people">
            {people.map(({ photo, ...person }) => (
              <Meet key={person.name} {...person} photo={`/images/team/${photo}`} />
            ))}
          </div>
        </section>
      ))}
      <section className="team-group">
        <h2>Students</h2>
        <ul className="students">
          {students.map(({ name, photo, school, year, residency }) => (
            <li key={name}>
              {photo ? (
                <Image src={`/images/team/${photo}`} alt="" width={132} height={132} />
              ) : (
                <span className="student-placeholder" aria-hidden="true">
                  {name.split(",")[0].split(" ").map((part) => part[0]).join("")}
                </span>
              )}
              <h3>{name}</h3>
              <p>{school}<br />{year}</p>
              {residency && <p>{residency}</p>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
