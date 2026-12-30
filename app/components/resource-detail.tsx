import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { type Braider, type Resource, resourcePath, resourcesFor } from "../content";
import { Share } from "./share";
import { Video } from "./video";

type Props = { resource: Resource; braider?: Braider };

export function ResourceDetail({ resource, braider }: Props) {
  const { title, lead, body, videoId, vimeoId, id, images } = resource;
  const related = resourcesFor(braider).find((other) => other.id === resource.related?.id);
  const link = videoId
    ? { url: `https://www.youtube.com/watch?v=${videoId}`, label: "Watch on YouTube" }
    : vimeoId ? { url: `https://vimeo.com/${vimeoId}`, label: "Watch on Vimeo" } : resource.link;
  return (
    <article className="container interior resource-detail">
      <Link href={braider ? `/${braider.id}` : "/resources"} className="back-link">
        <ArrowLeft size={18} /> {braider ? `${braider.name}’s resources` : "All resources"}
      </Link>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {body && <div className="about-copy resource-body">{body.map((text) => <p key={text}>{text}</p>)}</div>}
      {(videoId || vimeoId) && <Video key={id} id={id} videoId={videoId} vimeoId={vimeoId} title={title} />}
      <div className="detail-actions">
        {link && (
          <a className={videoId || vimeoId ? "text-link" : "button"} href={link.url} data-resource-exit>
            {link.label} <ArrowUpRight size={19} />
          </a>
        )}
        <Share resourceId={id} title={title} />
      </div>
      {related && (
        <p className="related">
          {resource.related?.intro} <Link href={resourcePath(related.id, braider)}>{related.lead}</Link>.
        </p>
      )}
      {resource.tips && (
        <p className="related">
          {resource.tips.intro} <a href={resource.tips.url}>{resource.tips.label}</a>.
        </p>
      )}
      {images?.map(({ heading, pages }) => (
        <section key={pages[0].src} className="resource-pages">
          {heading && <h2>{heading}</h2>}
          <div className={pages[0].height > pages[0].width ? "portrait-pages" : undefined}>
            {pages.map((page) => (
              <a key={page.src} href={page.src}>
                <Image {...page} alt={page.alt} sizes="(max-width: 920px) 88vw, 920px" />
              </a>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}
