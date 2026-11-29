import { LanguageSwitch } from "./LanguageSwitch";
import { getDictionary, type Locale } from "./dictionaries";
import Image from "next/image";
import compare from "../../public/screenshots/compare.webp";
import logic from "../../public/screenshots/logic.webp";
import workspace from "../../public/screenshots/workspace.webp";
import { assetUrl, compatibility, platforms, release, repository, supportEmail, version } from "./burnkit";
import { Flame } from "./Flame";

const features = [
  { name: "Operations", detail: "Read, Read ID, Blank Check, Erase, Program, Verify. Chip ID check before writing." },
  { name: "Files", detail: "BIN, Intel HEX, S-Record. JEDEC for PLDs." },
  { name: "Hex view", detail: "Byte inspector, CRC-32, image and chip dump comparison." },
  { name: "Stable Read", detail: "2–5 passes compared with each other." },
  { name: "Socket", detail: "ZIF placement diagram, required adapter, pin contact check." },
  { name: "Logic ICs", detail: "Test vectors with per-pin results, identification of unmarked parts." },
  { name: "SRAM", detail: "Data bus, address bus, and memory cell tests." },
  { name: "Programmer", detail: "T48 self-test, USB trace export." },
];

const gallery = [
  { image: compare, title: "Dump comparison", alt: "Hex view with differing bytes highlighted: 51 bytes differ in 5 runs" },
  { image: logic, title: "Logic IC test", alt: "Logic test of a 7400 with four failing vectors and pins 3 and 8 marked on the socket" },
];

export default async function Landing({ language }: { language: Locale }) {
  const dictionary: Record<string, string> = await getDictionary(language);
  const t = (text: string) => dictionary[text] ?? text;
  const format = new Intl.NumberFormat(language);
  return (
    <>
      <a className="skip-link" href="#main">{t("Skip to content")}</a>
      <header className="shell header">
        <a className="brand" href="#main"><Flame />BurnKit</a>
        <nav aria-label={t("Main navigation")}>
          <a href="#features">{t("Features")}</a>
          <a href="#compatibility">{t("Compatibility")}</a>
          <a href="#downloads">{t("Download")}</a>
          <a href={repository}>GitHub</a>
        </nav>
        <LanguageSwitch language={language} label={t("language")} />
      </header>

      <main id="main">
        <section className="shell hero" aria-labelledby="title">
          <div className="hero-copy">
            <h1 id="title">BurnKit</h1>
            <p className="lead">
              {t("Desktop app for the XGecu T48 programmer. Reads, programs, verifies, and tests chips.")}
            </p>
            <div className="actions">
              <a className="button primary" href="#downloads">{t("Download")}</a>
              <a className="button secondary" href="#compatibility">{t("Compatibility")}</a>
            </div>
          </div>
          <Flame className="hero-flame" />
        </section>

        <figure className="shell product-shot">
          <Image src={workspace} alt={t("BurnKit workspace with an SST39SF040 dump in the hex view, the chip inspector, and the socket placement diagram")} sizes="(max-width: 1240px) 95vw, 1200px" preload />
        </figure>

        <section className="shell section" id="features" aria-labelledby="features-title">
          <h2 id="features-title">{t("Features")}</h2>
          <dl className="features">
            {features.map(({ name, detail }) => <div key={name}><dt>{t(name)}</dt><dd>{t(detail)}</dd></div>)}
          </dl>
          <div className="gallery">
            {gallery.map(({ image, title, alt }) => (
              <figure key={title}>
                <Image src={image} alt={t(alt)} sizes="(max-width: 800px) 95vw, 590px" />
                <figcaption>{t(title)}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="shell section" id="compatibility" aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">{t("Compatibility")}</h2>
          <p className="section-note">{t("XGecu T48. Catalog entries include package variants.")}</p>
          <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="compatibility-title">
            <table>
              <thead>
                <tr>{["Chips", "Read", "Program", "Test", "Examples"].map((name) => <th key={name} scope="col">{t(name)}</th>)}</tr>
              </thead>
              <tbody>
                {compatibility.map(({ chips, read, program, test, examples }) => (
                  <tr key={chips}>
                    <th scope="row">{t(chips)}</th>
                    {[read, program, test].map((count, index) => (
                      <td key={index} className={count ? "count" : "none"}>{count ? format.format(count) : "—"}</td>
                    ))}
                    <td className="examples">{examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="downloads" id="downloads" aria-labelledby="downloads-title">
          <div className="shell downloads-inner">
            <div>
              <h2 id="downloads-title">{t("Download")}</h2>
              <p>BurnKit {version}</p>
              <a className="quiet-link" href={release}>{t("Setup steps and release notes")}</a>
            </div>
            <ul className="platform-list">
              {platforms.map(({ name, image, file, note, others = [] }) => (
                <li key={name}>
                  <Image src={image} alt="" unoptimized />
                  <div className="platform-name">
                    <strong>{name}</strong>
                    {note && <span>{note}</span>}
                    {others.length > 0 && (
                      <p className="other-builds">
                        {others.map((other) => (
                          <a className="quiet-link" key={other.file} aria-label={`${t("downloadFor").replace("{name}", name)}: ${other.label}`} href={assetUrl(other.file)}>{other.label}</a>
                        ))}
                      </p>
                    )}
                  </div>
                  <a className="button dark" aria-label={t("downloadFor").replace("{name}", name)} href={assetUrl(file)}>{t("Download")}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <div className="footer-brand">
          <a className="brand" href="#main"><Flame />BurnKit</a>
          <a href="https://solderdemon.com">by SolderDemon</a>
        </div>
        <div className="footer-groups">
          <div className="footer-group">
            <p>{t("contactPrompt")}</p>
            <a href={`mailto:${supportEmail}?subject=BurnKit`}>{supportEmail}</a>
          </div>
          <div className="footer-group">
            <p>{t("Source code")}</p>
            <a href={repository}>GitHub</a>
            <a href="https://github.com/Arcturus808/minipro-rs">minipro-core</a>
          </div>
        </div>
      </footer>
    </>
  );
}
