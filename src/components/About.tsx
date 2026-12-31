import Image from "next/image";
import { PaperTear } from "@/components/illustration/PaperTear";
import { workHistory } from "@/content/site";
import { LeafMark } from "@/components/ui/Icons";

const facts = [
  { label: "Based in", value: "Yangon, Myanmar · GMT+6:30" },
  { label: "Experience", value: "2+ years building production software" },
  { label: "Currently", value: "Mid-Level Full Stack Software Engineer at KME Solutions" },
  { label: "Availability", value: "Open to full-time roles & freelance work" },
];

export function About() {
  return (
    <section id="about" className="about section-paper">
      <PaperTear className="about__tear" />
      <div className="shell about__grid">
        <div className="about__aside" data-reveal>
          <p className="section-kicker">
            <LeafMark className="section-kicker__mark" />
            About
          </p>
          <h2 className="section-title about__title">The person behind the projects.</h2>
          <p className="about__aside-note">
            Engineer, teammate and maker — based in Yangon, building for people I know and people I may
            never meet.
          </p>
        </div>

        <div className="about__body">
          <p className="about__lead" data-reveal>
            I build for real people — and I like knowing exactly whose day gets a little easier.
          </p>
          <p data-reveal>
            I&apos;m Ye Htet San, a full-stack software engineer in Yangon. I started with small sites for
            people close to me: a Valentine&apos;s gift for my girlfriend, a portfolio for a friend heading
            abroad to work in a bakery, and a page for a friend working toward becoming a teacher. Those
            projects taught me to care about the person on the other side of the screen, not just the code.
          </p>
          <p data-reveal>
            Since then I&apos;ve built client websites, launched a digital storefront of my own, and joined
            KME Solutions, where I work on ZayOS — a multi-tenant commerce platform for orders, payments,
            inventory and delivery. I also mentor two junior developers, review pull requests and keep an
            eye on production.
          </p>
          <p data-reveal>
            Most of the work is translation: listening, understanding how a business really runs, then
            turning that into something clear, dependable and easy to use.
          </p>

          <dl className="about__facts" data-reveal>
            {facts.map((fact) => (
              <div key={fact.label} className="about__fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="about__portrait" data-reveal data-reveal-y="34">
          <div className="about__portrait-frame">
            <span className="photo-tape photo-tape--left" aria-hidden="true" />
            <span className="photo-tape photo-tape--right" aria-hidden="true" />
            <div className="about__portrait-image">
              <Image
                src="/media/ye-htet-san.webp"
                alt="Portrait of Ye Htet San"
                width={760}
                height={832}
                sizes="(max-width: 900px) 78vw, 360px"
                className="about__portrait-img"
              />
            </div>
            <figcaption>
              <span>Ye Htet San</span>
              <span>Yangon, Myanmar</span>
            </figcaption>
          </div>
          <p className="about__portrait-note">Full-stack engineer, field notes in hand.</p>
        </figure>
      </div>

      <div className="shell about__work" data-reveal>
        <p className="about__work-label">Where I&apos;ve worked</p>
        <ul className="about__work-list">
          {workHistory.map((item) => (
            <li key={item.company} className="about__work-row">
              <span className="about__work-company">{item.company}</span>
              <span className="about__work-role">{item.role}</span>
              <span className="about__work-dates">{item.dates}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
