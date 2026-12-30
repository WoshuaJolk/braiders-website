import { Meet } from "../components/meet";
import { directoryOnlyBraiders, fullName, listedBraiders } from "../content";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/braiders",
  title: "Our BRAIDers",
  description: "Introducing our incredible community experts and leaders. Meet BRAID’s trusted messengers and explore their resources.",
  card: "braiders",
  alt: `Our BRAIDers — ${listedBraiders.map(person => person.name).join(", ")}`,
});

export default function BraidersPage() {
  return (
    <div className="container interior people-page">
      <h1>Meet our BRAIDers.</h1>
      <p className="lead">Introducing our incredible community experts and leaders.</p>
      <div className="about-copy page-copy">
        <p>
          BRAIDers are trusted community leaders who bring knowledge, lived experience, and
          cultural understanding to conversations with clinicians and scientists. Together,
          they co-design and share timely, accurate, and culturally relevant health information
          with their communities.
        </p>
      </div>
      <h2 className="visually-hidden">Our BRAIDers</h2>
      <div className="people">
        {listedBraiders.map((person) => (
          <Meet
            key={person.id}
            name={fullName(person)}
            photo={`/images/leaders/${person.photo}`}
            affiliations={person.affiliations}
            bio={person.bio}
            resources={`/${person.id}`}
          />
        ))}
        {directoryOnlyBraiders.map((person) => (
          <Meet
            key={person.name}
            name={fullName(person)}
            photo={`/images/leaders/${person.photo}`}
            affiliations={person.affiliations}
            bio={person.bio}
          />
        ))}
      </div>
    </div>
  );
}
