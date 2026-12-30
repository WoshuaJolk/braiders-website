import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CirclePlay } from "lucide-react";
import { type Braider, resourcePath, resourcesFor } from "../content";
import { Share } from "./share";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export function ResourceList({ braider, title }: { braider?: Braider; title?: string }) {
  return (
    <div className="resources">
      <div className="resources-heading">
        {title && <h2>{title}</h2>}
        <Link className="tutorial" href="/tutorial">
          <CirclePlay size={22} /> How to share resources
        </Link>
      </div>
      <ul className="resource-list">
        {resourcesFor(braider).map(({ id, title, kind, date }) => {
          const path = resourcePath(id, braider);
          return (
            <li key={id}>
              <Link className="resource-entry" href={path}>
                <div className="photo">
                  <Image src={`/images/resources/${id}.png`} alt="" fill sizes="200px" />
                </div>
                <div>
                  <p className="resource-meta">
                    {kind}
                    <span aria-hidden="true">·</span>
                    <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                  </p>
                  <h2>{title} <ArrowRight size={22} /></h2>
                </div>
              </Link>
              <Share resourceId={id} title={title} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
