import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  title: string;
  lead: string;
  image: { src: string; width: number; height: number; alt: string };
  children: ReactNode;
};

export function PageIntro({ title, lead, image, children }: Props) {
  return (
    <div className="page-intro">
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="about-copy">{children}</div>
      </div>
      <Image {...image} alt={image.alt} preload sizes="(max-width: 800px) 88vw, 40vw" />
    </div>
  );
}
