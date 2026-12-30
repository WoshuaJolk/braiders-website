"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";

/** The opening lines of a biography, with a button that reveals the rest. */
export function Bio({ name, paragraphs }: { name: string; paragraphs: string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="bio">
      <div id={id} className={open ? undefined : "bio-excerpt"}>
        {(open ? paragraphs : paragraphs.slice(0, 1)).map((text) => <p key={text}>{text}</p>)}
      </div>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Plus size={18} /> {open ? "Read less" : "Read more"}
        <span className="visually-hidden"> about {name}</span>
      </button>
    </div>
  );
}
