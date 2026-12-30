"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./brand";

// Every page is a plain, visible link. Avoid dropdowns: many visitors are new to computers.
const links = [
  ["Home", "/"],
  ["About BRAID", "/model"],
  ["Our Team", "/team"],
  ["Our BRAIDers", "/braiders"],
  ["Our Experts", "/experts"],
  ["Health Resources", "/resources"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        toggle.current?.focus();
        setOpen(false);
      }}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="container header-inner">
        <Brand />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />} {open ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {links.map(([text, url]) => <Link key={url} href={url}>{text}</Link>)}
          <Link href="/contact" className="nav-contact">Contact Us</Link>
        </nav>
        <Link className="button header-button" href="/contact">Contact Us</Link>
      </div>
    </header>
  );
}
