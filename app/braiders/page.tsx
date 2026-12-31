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
  // Introduce the newer community experts immediately after Bishop Senior and Rev. Peart.
  const directory = [
    ...listedBraiders.slice(0, 2),
    ...directoryOnlyBraiders,
    ...listedBraiders.slice(2),
  ];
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
        {directory.map((person) => (
          <Meet
            key={"id" in person ? person.id : person.name}
            name={fullName(person)}
            photo={`/images/leaders/${person.photo}`}
            braiderPortrait
            affiliations={person.affiliations}
            bio={person.bio}
            resources={"id" in person ? `/${person.id}` : undefined}
          />
        ))}
      </div>
    </div>
  );
}
