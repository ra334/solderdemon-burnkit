import Image from "next/image";
import compare from "../../public/screenshots/compare.webp";
import contact from "../../public/screenshots/contact.webp";
import logic from "../../public/screenshots/logic.webp";
import picker from "../../public/screenshots/picker.webp";
import workspace from "../../public/screenshots/workspace.webp";
import t48 from "../../public/programmers/t48.webp";
import { platforms, releases, repository, support } from "./burnkit";
import { Flame } from "./Flame";

const programSteps = [
  { name: "Check ID", detail: "Compare the chip ID with the catalog." },
  { name: "Erase", detail: "Clear the chip after you confirm." },
  { name: "Blank check", detail: "Make sure the region is empty." },
  { name: "Write", detail: "Program the selected buffer." },
  { name: "Verify", detail: "Compare every byte with the buffer." },
];

const formats = [
  { name: "BIN", detail: "Raw bytes, saved exactly as they are." },
  { name: "Intel HEX", detail: "Checksums and gaps are checked before the file loads." },
  { name: "S-Record", detail: "S1, S2, and S3 records with a verified count." },
  { name: "JEDEC", detail: "Fuse maps for ATF PLDs." },
];

const hasDownloads = platforms.some(({ asset }) => asset);

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="shell header">
        <a className="brand" href="#main"><Flame />BurnKit</a>
        <nav aria-label="Main navigation">
          <a href="#programming">Features</a>
          <a href="#support">Chip support</a>
          <a href="#downloads">Downloads</a>
          <a href={repository}>GitHub</a>
        </nav>
      </header>

      <main id="main">
        <section className="shell hero" aria-labelledby="title">
          <div className="hero-copy">
            <h1 id="title">Know what’s on the chip.</h1>
            <p className="lead">
              BurnKit is a desktop app for the XGecu T48. Read, program, verify, and test chips,
              with the correct socket position always in view.
            </p>
            <div className="actions">
              <a className="button primary" href="#downloads">{hasDownloads ? "Download" : "Release status"}</a>
              <a className="button secondary" href="#support">Check chip support</a>
            </div>
          </div>
          <Flame className="hero-flame" />
        </section>

        <figure className="shell product-shot">
          <Image src={workspace} alt="BurnKit workspace with an SST39SF040 dump in the hex view, the chip inspector, and the socket placement diagram" sizes="(max-width: 1240px) 95vw, 1200px" preload />
          <figcaption>Screenshots are from BurnKit’s demo mode, which runs without a programmer.</figcaption>
        </figure>

        <section className="shell section" id="programming" aria-labelledby="programming-title">
          <div className="section-intro">
            <h2 id="programming-title">One program job, five steps</h2>
            <p>A full flash write runs in this order. If a step fails, BurnKit stops and tells you where.</p>
          </div>
          <ol className="steps">
            {programSteps.map(({ name, detail }) => (
              <li key={name}><strong>{name}</strong><span>{detail}</span></li>
            ))}
          </ol>
        </section>

        <section className="shell feature" aria-labelledby="compare-title">
          <div className="feature-copy">
            <h2 id="compare-title">See every byte that changed</h2>
            <p>Compare an image with a chip dump. Differences are highlighted in the hex view, and you can jump from one to the next.</p>
            <p>Old or marginal chip? Stable Read makes two to five passes and keeps the dump only when all of them match.</p>
          </div>
          <Image className="shot" src={compare} alt="Hex view with differing bytes highlighted: 51 bytes differ in 5 runs" sizes="(max-width: 800px) 95vw, 560px" />
        </section>

        <section className="shell feature feature--flip" aria-labelledby="contact-title">
          <div className="feature-copy">
            <h2 id="contact-title">Find the pin that isn’t touching</h2>
            <p>On the T48, the contact check names each chip pin without contact and marks its ZIF position on the diagram. Reseat the chip and try again.</p>
            <p>For packages that do not fit the socket, BurnKit shows the adapter you need.</p>
          </div>
          <Image className="shot" src={contact} alt="Socket placement dialog reporting no contact on pins 3, 14, and 28" sizes="(max-width: 800px) 95vw, 620px" />
        </section>

        <section className="shell feature" aria-labelledby="logic-title">
          <div className="feature-copy">
            <h2 id="logic-title">Test logic, SRAM, and the programmer</h2>
            <p>Run logic ICs through their test vectors and see which pin gave the wrong level. Lost the marking? BurnKit can try catalog parts until one fits.</p>
            <p>SRAM tests cover the data bus, address bus, and memory cells. A self-test checks the T48’s own pin drivers.</p>
          </div>
          <Image className="shot" src={logic} alt="Logic test of a 7400 with four failing vectors and pins 3 and 8 marked on the socket" sizes="(max-width: 800px) 95vw, 620px" />
        </section>

        <section className="shell feature feature--flip" aria-labelledby="files-title">
          <div className="feature-copy">
            <h2 id="files-title">Pick the part. Open the file.</h2>
            <p>Search the catalog by part number and filter by chip type. BurnKit detects the image format from its content.</p>
            <dl className="formats">
              {formats.map(({ name, detail }) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}
            </dl>
          </div>
          <Image className="shot" src={picker} alt="Chip picker showing two results for SST39 and filters for chip types" sizes="(max-width: 800px) 95vw, 620px" />
        </section>

        <section className="shell section" id="support" aria-labelledby="support-title">
          <div className="support-head">
            <div className="section-intro">
              <h2 id="support-title">What works on the T48 today</h2>
              <p>BurnKit is in active development. We call a part confirmed only after it has run on a real programmer.</p>
              <a className="text-link" href={`${repository}/blob/HEAD/docs/t48-integration.md`}>Read the hardware record</a>
            </div>
            <Image className="t48" src={t48} alt="XGecu T48 programmer" unoptimized />
          </div>
          <div className="support-list">
            {support.map(({ level, tone, note, parts }) => (
              <div className="support-row" key={level}>
                <div>
                  <h3 className={`level level--${tone}`}>{level}</h3>
                  <p>{note}</p>
                </div>
                <ul>{parts.map((part) => <li key={part}>{part}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="downloads" id="downloads" aria-labelledby="downloads-title">
          <div className="shell downloads-inner">
            <div>
              <h2 id="downloads-title">{hasDownloads ? "Download BurnKit" : "BurnKit is coming to macOS first"}</h2>
              <p>{hasDownloads ? "Choose the build for your system." : "The installer will appear here with the first release. Until then, you can build BurnKit from source."}</p>
              <a className="button dark" href={hasDownloads ? releases : repository}>{hasDownloads ? "All releases" : "View source"}</a>
            </div>
            <ul className="platform-list">
              {platforms.map(({ name, image, status, asset }) => (
                <li key={name}>
                  <Image src={image} alt="" unoptimized />
                  <strong>{name}</strong>
                  {asset
                    ? <a className="button dark" aria-label={`Download for ${name}`} href={`${releases}/latest/download/${encodeURIComponent(asset)}`}>Download</a>
                    : <span>{status}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <a className="brand" href="#main"><Flame />BurnKit</a>
        <p>A <a href="https://solderdemon.com">SolderDemon</a> project. Source on <a href={repository}>GitHub</a>. Uses <a href="https://github.com/Arcturus808/minipro-rs">minipro-core</a>. XGecu and T48 are names of their respective owner.</p>
      </footer>
    </>
  );
}
