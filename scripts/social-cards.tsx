// Run npm run cards with Chrome installed when the brand or the directory changes.
// These are static assets so sharing a link never needs a browser on the server.
/* eslint-disable @next/next/no-img-element, @next/next/no-head-element -- Standalone HTML rendered from local files outside Next.js. */
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { renderToStaticMarkup } from "react-dom/server";
import { braiders, fullName, listedBraiders, resources, resourcesFor, type Braider } from "../app/content";

const styles = `
  @font-face { font-family: DM; src: url(app/fonts/dm-sans.woff2); font-weight: 100 1000 }
  @font-face { font-family: News; src: url(app/fonts/newsreader.woff2); font-weight: 200 800 }
  @font-face { font-family: News; src: url(app/fonts/newsreader-italic.woff2); font-style: italic; font-weight: 200 800 }
  * { box-sizing: border-box; margin: 0 }
  body { font: 560 25px DM; color: var(--ink) }
  article, aside { background: var(--paper); display: flex; align-items: center; justify-content: center }
  article { width: 1200px; height: 630px; position: relative; justify-content: space-between; padding: 0 32px 0 70px }
  header, footer { display: flex; align-items: center; gap: 12px; position: absolute; left: 70px }
  header { top: 68px; color: var(--navy); font-size: 46px; font-weight: 760; letter-spacing: .025em }
  footer { bottom: 72px; height: 58px; color: var(--ink); gap: 16px }
  h1 { font: 475 90px/1.015 News; letter-spacing: -.033em; font-variation-settings: "opsz" 50;
       width: 470px; text-wrap: balance; margin-top: 22px }
  article:has(.portrait) h1 { width: 525px }
  article:not(:has(footer)) h1 { margin-top: 76px }
  em { position: relative; color: var(--blue) }
  em svg { position: absolute; width: 105%; top: 91%; left: -2%; fill: var(--gold) }
  .art { width: 590px; mix-blend-mode: multiply; filter: brightness(1.015) }
  .portrait { margin-right: 50px; width: 458px; height: 490px; border-radius: 50% 50% 18px 18px;
              box-shadow: 15px 15px var(--tint); object-fit: cover }
  .directory { display: grid; grid-template-columns: repeat(3, 172px); gap: 15px; margin-right: 28px }
  .directory img { width: 172px; height: 172px; object-fit: cover; border-radius: 50% }
  footer img { width: 62px; height: 62px; border-radius: 50%; object-fit: cover }
  aside { width: 180px; height: 180px }
`;

function Portrait({ person, className }: { person: Braider; className?: string }) {
  if (!person.photo) return null;
  return <img className={className} src={`public/images/leaders/${person.photo}`} alt="" />;
}

function Card({ id, title, profile, from }: {
  id: string; title: string; profile?: Braider; from?: Braider;
}) {
  const split = title.split(",")[0].lastIndexOf(" ");
  return (
    <article id={id}>
      <header><img src="app/mark.svg" width="57" alt="" />BRAID</header>
      <h1>
        {title.slice(0, split)}{" "}
        <em>
          {title.slice(split + 1)}
          <svg viewBox="0 0 264 22">
            <path d="M0 16C69-1 173-4 253 8l-11 1 18 3 3 2C176 6 87 9 5 20l5-2-10 1Z" />
            <path d="M58 17C128 8 204 10 237 16C181 12 138 12 58 17Z" />
          </svg>
        </em>
      </h1>
      {(from || profile) && <footer>
        {from ? <><Portrait person={from} />From {from.name}</> : <>
          <svg width="48" viewBox="0 0 50 18" fill="none" stroke="var(--dark-gold)" strokeWidth="2">
            <path d="M1 3c8 0 8 12 16 12S25 3 33 3s8 12 16 12M1 15c8 0 8-12 16-12s8 12 16 12S41 3 49 3" />
          </svg>
          Community resources
        </>}
      </footer>}
      {profile?.photo ? <Portrait person={profile} className="portrait" /> :
        id === "braiders" ? <div className="directory">{listedBraiders.map(person => (
          <Portrait key={person.id} person={person} />
        ))}</div> : <img className="art" src="public/images/bronx-community.png" alt="" />}
    </article>
  );
}

function Cards({ palette }: { palette: string }) {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <base href={pathToFileURL(process.cwd() + "/").href} />
        <style>{palette + styles}</style>
      </head>
      <body>
        <Card id="home" title="Help your community thrive." />
        <Card id="resources" title="Community resources" />
        <Card id="braiders" title="Our BRAIDers" />
        <Card id="model" title="The BRAID model" />
        <Card id="team" title="Meet our team." />
        <Card id="experts" title="Meet our experts." />
        <Card id="scholarship" title="Scholarship" />
        <Card id="tutorial" title="How to share resources" />
        <Card id="contact" title="Contact us" />
        {braiders.map(person => (
          <Card key={person.id} id={person.id} title={fullName(person)} profile={person} />
        ))}
        {resources.map(({ id, title }) => <Card key={id} id={id} title={title} />)}
        {braiders.flatMap(from => resourcesFor(from).map(({ id, title }) => (
          <Card key={from.id + id} id={`${from.id}-${id}`} title={title} from={from} />
        )))}
        <aside><img width="110" src="app/mark.svg" alt="" /></aside>
      </body>
    </html>
  );
}

async function render() {
  const browser = await chromium.launch({ channel: "chrome" });
  const folder = await mkdtemp(join(tmpdir(), "braid-"));
  try {
    const file = join(folder, "cards.html");
    const palette = await readFile("app/palette.css", "utf8");
    await writeFile(file, "<!doctype html>" + renderToStaticMarkup(<Cards palette={palette} />));
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(pathToFileURL(file).href);
    await page.evaluate(async () => {
      await document.fonts.ready;
      if ([...document.fonts].some(font => font.status !== "loaded") ||
          [...document.images].some(image => !image.naturalWidth)) throw Error("Missing card asset");
      for (const title of document.querySelectorAll("h1")) {
        let size = parseFloat(getComputedStyle(title).fontSize);
        while (title.offsetHeight > 280 || title.scrollWidth > title.offsetWidth + 10) {
          if (--size < 55) throw Error(`Headline too long: ${title.innerText}`);
          title.style.fontSize = size + "px";
        }
      }
    });
    await mkdir("public/og", { recursive: true });
    for (const card of await page.locator("article").all()) {
      const id = await card.getAttribute("id");
      await card.screenshot({ path: `public/og/${id}.jpg`, quality: 90 });
    }
    await page.locator("aside").screenshot({ path: "app/apple-icon.png" });
  } finally {
    await browser.close();
    await rm(folder, { recursive: true, force: true });
  }
}

void render();
