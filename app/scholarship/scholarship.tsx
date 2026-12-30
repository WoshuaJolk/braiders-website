import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import type { Publication } from "./publications";

export function Scholarship({ publications, children }: { publications: Publication[]; children?: ReactNode }) {
  return (
    <div className="container interior">
      <PageIntro
        title="Scholarship"
        lead="Published papers and poster presentations"
        image={{ src: "/images/scholarship.jpg", width: 1400, height: 1295, alt: "Six members of the BRAID team at the IHI Forum in 2022" }}
      >
        <p>
          At BRAID, we take pride in our strong community partnerships and our
          commitment to evidence-based research. Our publications and poster
          presentations reflect our dedication to addressing community needs through
          rigorous data analysis and innovative solutions. Explore our latest work to
          see how we are making a difference together.
        </p>
      </PageIntro>
      <section className="publications">
        <h2>Publications</h2>
        <ul>
          {publications.map(({ title, authors, journal, url }) => (
            <li key={title}>
              <h3>{url ? <a href={url}>{title} <ArrowUpRight size={18} /></a> : title}</h3>
              <p>{authors}</p>
              <p><cite>{journal}</cite></p>
            </li>
          ))}
        </ul>
      </section>
      {children}
    </div>
  );
}
