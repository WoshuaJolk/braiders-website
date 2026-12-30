import type { Metadata } from "next";
import Image from "next/image";
import Home from "../page";
import { homeMetadata } from "../social";

export const metadata: Metadata = {
  ...homeMetadata,
  robots: { index: false },
};

export default function OriginalHome() {
  return (
    <>
      <Home />
      <figure className="about">
        <div className="container testimonial">
          <blockquote>“BRAID helped me build trust in local hospitals among our congregants.”</blockquote>
          <figcaption>
            <Image src="/images/ian-fernandez.png" width={72} height={72} alt="" />
            <span>Ian Fernandez<br />Youth Leader at Saint Dominic’s</span>
          </figcaption>
        </div>
      </figure>
    </>
  );
}
