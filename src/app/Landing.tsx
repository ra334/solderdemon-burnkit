import { LanguageSwitch } from "./LanguageSwitch";
import { getDictionary, type Locale } from "./dictionaries";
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

export default async function Landing({ language }: { language: Locale }) {
  const dictionary: Record<string, string> = await getDictionary(language);
  const t = (text: string) => dictionary[text] ?? text;
  return (
    <>
      <a className="skip-link" href="#main">{t("Skip to content")}</a>
      <header className="shell header">
        <a className="brand" href="#main"><Flame />BurnKit</a>
        <nav aria-label={t("Main navigation")}>
          <a href="#programming">{t("Features")}</a>
          <a href="#support">{t("Chip support")}</a>
          <a href="#downloads">{t("Downloads")}</a>
          <a href={repository}>GitHub</a>
        </nav>
        <LanguageSwitch language={language} label={t("language")} />
      </header>

      <main id="main">
        <section className="shell hero" aria-labelledby="title">
          <div className="hero-copy">
            <h1 id="title">{t("Know what’s on the chip.")}</h1>
            <p className="lead">
              {t("BurnKit is a desktop app for the XGecu T48. Read, program, verify, and test chips, with the correct socket position always in view.")}
            </p>
            <div className="actions">
              <a className="button primary" href="#downloads">{hasDownloads ? t("Download") : t("Release status")}</a>
              <a className="button secondary" href="#support">{t("Check chip support")}</a>
            </div>
          </div>
          <Flame className="hero-flame" />
        </section>

        <figure className="shell product-shot">
          <Image src={workspace} alt={t("BurnKit workspace with an SST39SF040 dump in the hex view, the chip inspector, and the socket placement diagram")} sizes="(max-width: 1240px) 95vw, 1200px" preload />
          <figcaption>{t("Screenshots are from BurnKit’s demo mode, which runs without a programmer.")}</figcaption>
        </figure>

        <section className="shell section" id="programming" aria-labelledby="programming-title">
          <div className="section-intro">
            <h2 id="programming-title">{t("One program job, five steps")}</h2>
            <p>{t("A full flash write runs in this order. If a step fails, BurnKit stops and tells you where.")}</p>
          </div>
          <ol className="steps">
            {programSteps.map(({ name, detail }) => (
              <li key={name}><strong>{t(name)}</strong><span>{t(detail)}</span></li>
            ))}
          </ol>
        </section>

        <section className="shell feature" aria-labelledby="compare-title">
          <div className="feature-copy">
            <h2 id="compare-title">{t("See every byte that changed")}</h2>
            <p>{t("Compare an image with a chip dump. Differences are highlighted in the hex view, and you can jump from one to the next.")}</p>
            <p>{t("Old or marginal chip? Stable Read makes two to five passes and keeps the dump only when all of them match.")}</p>
          </div>
          <Image className="shot" src={compare} alt={t("Hex view with differing bytes highlighted: 51 bytes differ in 5 runs")} sizes="(max-width: 800px) 95vw, 560px" />
        </section>

        <section className="shell feature feature--flip" aria-labelledby="contact-title">
          <div className="feature-copy">
            <h2 id="contact-title">{t("Find the pin that isn’t touching")}</h2>
            <p>{t("On the T48, the contact check names each chip pin without contact and marks its ZIF position on the diagram. Reseat the chip and try again.")}</p>
            <p>{t("For packages that do not fit the socket, BurnKit shows the adapter you need.")}</p>
          </div>
          <Image className="shot" src={contact} alt={t("Socket placement dialog reporting no contact on pins 3, 14, and 28")} sizes="(max-width: 800px) 95vw, 620px" />
        </section>

        <section className="shell feature" aria-labelledby="logic-title">
          <div className="feature-copy">
            <h2 id="logic-title">{t("Test logic, SRAM, and the programmer")}</h2>
            <p>{t("Run logic ICs through their test vectors and see which pin gave the wrong level. Lost the marking? BurnKit can try catalog parts until one fits.")}</p>
            <p>{t("SRAM tests cover the data bus, address bus, and memory cells. A self-test checks the T48’s own pin drivers.")}</p>
          </div>
          <Image className="shot" src={logic} alt={t("Logic test of a 7400 with four failing vectors and pins 3 and 8 marked on the socket")} sizes="(max-width: 800px) 95vw, 620px" />
        </section>

        <section className="shell feature feature--flip" aria-labelledby="files-title">
          <div className="feature-copy">
            <h2 id="files-title">{t("Pick the part. Open the file.")}</h2>
            <p>{t("Search the catalog by part number and filter by chip type. BurnKit detects the image format from its content.")}</p>
            <dl className="formats">
              {formats.map(({ name, detail }) => <div key={name}><dt>{name}</dt><dd>{t(detail)}</dd></div>)}
            </dl>
          </div>
          <Image className="shot" src={picker} alt={t("Chip picker showing two results for SST39 and filters for chip types")} sizes="(max-width: 800px) 95vw, 620px" />
        </section>

        <section className="shell section" id="support" aria-labelledby="support-title">
          <div className="support-head">
            <div className="section-intro">
              <h2 id="support-title">{t("What works on the T48 today")}</h2>
              <p>{t("BurnKit is in active development. We call a part confirmed only after it has run on a real programmer.")}</p>
              <a className="text-link" href={`${repository}/blob/HEAD/docs/t48-integration.md`}>{t("Read the hardware record")}</a>
            </div>
            <Image className="t48" src={t48} alt={t("XGecu T48 programmer")} unoptimized />
          </div>
          <div className="support-list">
            {support.map(({ level, tone, note, parts }) => (
              <div className="support-row" key={level}>
                <div>
                  <h3 className={`level level--${tone}`}>{t(level)}</h3>
                  <p>{t(note)}</p>
                </div>
                <ul>{parts.map((part) => <li key={part}>{t(part)}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="downloads" id="downloads" aria-labelledby="downloads-title">
          <div className="shell downloads-inner">
            <div>
              <h2 id="downloads-title">{hasDownloads ? t("Download BurnKit") : t("BurnKit is coming to macOS first")}</h2>
              <p>{hasDownloads ? t("Choose the build for your system.") : t("The installer will appear here with the first release. Until then, you can build BurnKit from source.")}</p>
              <a className="button dark" href={hasDownloads ? releases : repository}>{hasDownloads ? t("All releases") : t("View source")}</a>
            </div>
            <ul className="platform-list">
              {platforms.map(({ name, image, status, asset }) => (
                <li key={name}>
                  <Image src={image} alt="" unoptimized />
                  <strong>{name}</strong>
                  {asset
                    ? <a className="button dark" aria-label={t("downloadFor").replace("{name}", name)} href={`${releases}/latest/download/${encodeURIComponent(asset)}`}>{t("Download")}</a>
                    : <span>{t(status)}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <a className="brand" href="#main"><Flame />BurnKit</a>
        <p>{t("footerStart")}<a href="https://solderdemon.com">SolderDemon</a>{t("footerSource")}<a href={repository}>GitHub</a>{t("footerUses")}<a href="https://github.com/Arcturus808/minipro-rs">minipro-core</a>{t("footerEnd")}</p>
      </footer>
    </>
  );
}
