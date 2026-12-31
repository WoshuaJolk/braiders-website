import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import type { Publication } from "./publications";

function PublicationAuthors({ authors, communityAuthors }: Pick<Publication, "authors" | "communityAuthors">) {
  if (!communityAuthors?.length) return <>{authors}</>;

  return (
    <>
      {authors.split(/(,\s+|\s+and\s+)/).map((part, index) =>
        communityAuthors.includes(part.replace(/[.*]+$/, "")) ? (
          <strong className="community-author" key={index}>
            {part.replace(/\.$/, "")}<sup aria-label="BRAIDer – Community Partner and Co-author">†</sup>{part.endsWith(".") ? "." : ""}
          </strong>
        ) : part
      )}
    </>
  );
}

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
        {publications.some(({ communityAuthors }) => communityAuthors?.length) && (
          <p className="community-author-legend">
            <strong>†</strong> BRAIDer – Community Partner and Co-author
          </p>
        )}
        <ul>
          {publications.map(({ title, authors, journal, url, communityAuthors, policyBriefUrl, manuscriptUrl, pdfUrl, pdfRequiresAccess, abstractUrl, plainLanguageSummary }) => (
            <li key={title}>
              <h3>{url ? <a href={url}>{title} <ArrowUpRight size={18} /></a> : title}</h3>
              <p><PublicationAuthors authors={authors} communityAuthors={communityAuthors} /></p>
              <p><cite>{journal}</cite></p>
              {(policyBriefUrl || manuscriptUrl || pdfUrl || abstractUrl) && (
                <div className="publication-reading-links">
                  {policyBriefUrl && (
                    <a className="policy-brief-link" href={policyBriefUrl}>
                      Read the plain-language community policy brief (PDF) <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {manuscriptUrl && (
                    <a href={manuscriptUrl}>Free accepted manuscript <ArrowUpRight size={16} aria-hidden="true" /></a>
                  )}
                  {pdfUrl && (
                    <a href={pdfUrl}>
                      {pdfRequiresAccess ? "Publisher PDF (access required)" : "Free full-text PDF"} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {abstractUrl && (
                    <a href={abstractUrl}>Free abstract <ArrowUpRight size={16} aria-hidden="true" /></a>
                  )}
                </div>
              )}
              {plainLanguageSummary?.length ? (
                <details className="publication-summary">
                  <summary>Read the plain-language summary</summary>
                  <div className="publication-summary-content">
                    {plainLanguageSummary.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                </details>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
      {children}
    </div>
  );
}
