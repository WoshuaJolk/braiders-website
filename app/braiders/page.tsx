import { Meet } from "../components/meet";
import { fullName, listedBraiders } from "../content";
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
    <div className="container interior">
      <h1>Meet our BRAIDers.</h1>
      <p className="lead">Introducing our incredible community experts and leaders.</p>
      <div className="about-copy page-copy">
        <p>
          “BRAIDers” are trusted leaders within their communities, who bring a wealth
          of knowledge, experience, and cultural understanding to our collaborative
          efforts.
        </p>
        <p>
          As experts in what matters most to the voices they represent, BRAIDers
          dialogue with clinicians and scientists around health issues. The insights
          and guidance they share are essential in codesigning and delivering timely,
          accurate, and culturally relevant health information to their communities.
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
      </div>
    </div>
  );
}
