import Image from "next/image";
import { PaperTear } from "@/components/illustration/PaperTear";
import { LeafMark } from "@/components/ui/Icons";

const facts = [
  { label: "Based in", value: "Yangon, Myanmar · GMT+6:30" },
  { label: "Experience", value: "2+ years building production software" },
  { label: "Currently", value: "Mid-Level Full Stack Software Engineer at KME Solutions" },
  { label: "Availability", value: "Open to full-time roles & freelance work" },
];

const principles = [
  {
    title: "Make it make sense.",
    body: "Good software starts with understanding the real business, not the first ticket. I ask questions early and keep the model honest.",
  },
  {
    title: "Make it hold.",
    body: "Reliability is designed into data flow, state and failure paths. I care about what happens when the network drops or the queue backs up.",
  },
  {
    title: "Leave the field clearer.",
    body: "Write the spec, the test and the handover note. The next person should be able to move faster because the work is legible.",
  },
];

export function About() {
  return (
    <section id="about" className="about section-paper">
      <PaperTear className="about__tear" />
      <div className="shell about__grid">
        <div className="about__aside" data-reveal>
          <p className="section-kicker">
            <LeafMark className="section-kicker__mark" />
            Field Notes
          </p>
          <h2 className="section-title about__title">The person behind the product.</h2>
          <p className="about__aside-note">
            Notes on how I got here, what I care about, and how I like to work.
          </p>
        </div>

        <div className="about__body">
          <p className="about__lead" data-reveal>
            I like the whole field — the architecture, the edge cases, and the people who have to use it.
          </p>
          <p data-reveal>
            I&apos;m Ye Htet San, a full-stack software engineer with more than two years of experience
            building business software. I started in transactional systems and enterprise telecom
            integrations, then moved deeper into product engineering. Today I work on ZayOS, a multi-tenant
            omnichannel commerce platform at KME Solutions.
          </p>
          <p data-reveal>
            Most of the work is translation: turning a messy business need into a data model, a clear
            interface and a system that keeps behaving when things go wrong. Alongside client work, I
            planned, built and launched my own commercial product, Tokenation. I also mentor developers,
            review code and look after production deployments.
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

      <div className="shell">
        <div className="about__principles">
          {principles.map((principle) => (
            <article key={principle.title} className="principle" data-reveal>
              <span className="principle__mark" aria-hidden="true">
                <LeafMark />
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
