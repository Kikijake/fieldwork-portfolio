import Image from "next/image";
import {
  projectCards,
  projectLinks,
  tokenationFeatures,
  tokenationPillars,
  zayosTags,
  zayosWorkstreams,
} from "@/content/projects";
import { ArrowUpRight, GitHubIcon, LeafMark } from "@/components/ui/Icons";

export function Projects() {
  return (
    <section id="projects" className="projects section-paper">
      <div className="shell">
        <header className="projects__header">
          <div data-reveal>
            <p className="section-kicker">
              <LeafMark className="section-kicker__mark" />
              Projects
            </p>
            <h2 className="section-title projects__title">Eleven things I built for real people.</h2>
          </div>
          <p className="projects__intro" data-reveal>
            The big products first, then client sites, gifts for people I love and small tools I built
            along the way. Every one of them started with a real person and a real problem.
          </p>
        </header>

        {/* ZayOS */}
        <article className="project project--zayos" aria-labelledby="project-zayos-title">
          <div className="project__grain" aria-hidden="true" />
          <div className="zayos-hero">
            <div className="zayos-hero__copy">
              <div className="project__meta project__meta--light" data-reveal>
                <span className="project__type project__type--lime">Flagship · Team product</span>
                <span>KME Solutions</span>
                <span>Jul 2026 – Present</span>
              </div>
              <h3 id="project-zayos-title" className="project__title project__title--light" data-reveal>
                ZayOS
              </h3>
              <p className="project__tagline project__tagline--light" data-reveal>
                Commerce, conversations and operations in one workspace.
              </p>
              <p data-reveal>
                ZayOS is a multi-tenant commerce platform where a business can run orders, inventory,
                payments, delivery and subscriptions — and talk to its customers — from one place. I work
                across the product at KME Solutions.
              </p>
              <div className="project__actions" data-reveal>
                <a
                  className="button button--lime"
                  href={projectLinks.zayos.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit zayos.com.mm
                  <ArrowUpRight width={18} height={18} />
                </a>
                <span className="project__role project__role--light">Mid-Level Full Stack Engineer</span>
              </div>

              <details className="project-expand" data-reveal>
                <summary>
                  <span>More about what I built</span>
                  <span className="project-expand__icon" aria-hidden="true" />
                </summary>
                <div className="project-expand__body">
                  <p>
                    I work on the order, inventory, payment, delivery and subscription workflows, build
                    Messenger and Telegram integrations, and help make the real-time parts of the system
                    steadier. I also mentor two junior developers, review pull requests and help look after
                    production deployments.
                  </p>
                  <div className="zayos-workstreams">
                    <span className="zayos-workstreams__label">What I work on</span>
                    <ul>
                      {zayosWorkstreams.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <ul className="project-expand__tags" aria-label="Technologies">
                    {zayosTags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </div>

            <div className="zayos-hero__visual" data-reveal data-reveal-y="36">
              <div className="browser-frame browser-frame--dark browser-frame--lift">
                <div className="browser-frame__bar" aria-hidden="true">
                  <span className="browser-frame__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-frame__url">zayos.com.mm</span>
                </div>
                <Image
                  src="/media/zayos-landing.webp"
                  alt="ZayOS homepage: Manage online sales from chat to delivery, with connected channel and workflow cards"
                  width={1440}
                  height={1020}
                  sizes="(max-width: 1023px) 92vw, 54vw"
                  className="browser-frame__image"
                />
              </div>
            </div>
          </div>
        </article>

        {/* Tokenation */}
        <article className="project project--tokenation" aria-labelledby="project-tokenation-title">
          <div className="tokenation-grid">
            <div className="tokenation-copy">
              <div className="project__meta" data-reveal>
                <span className="project__type project__type--green">Independent product</span>
                <span>Launched 5 Sep 2026</span>
                <span>Live</span>
              </div>
              <h3 id="project-tokenation-title" className="project__title project__title--ink" data-reveal>
                Tokenation
              </h3>
              <p className="project__tagline project__tagline--ink" data-reveal>
                A live storefront, built end to end.
              </p>
              <p data-reveal>
                Tokenation is my own digital product shop, live since 5 September 2026. I planned it, built
                it and run it on my own — from the customer storefront to the admin dashboard, the API and
                the production servers.
              </p>
              <div className="project__actions" data-reveal>
                <a
                  className="button button--primary"
                  href={projectLinks.tokenation.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit tokenation.shop
                  <ArrowUpRight width={18} height={18} />
                </a>
                <span className="project__role">Creator &amp; Full Stack Engineer</span>
              </div>

              <details className="project-expand project-expand--paper" data-reveal>
                <summary>
                  <span>More about what I built</span>
                  <span className="project-expand__icon" aria-hidden="true" />
                </summary>
                <div className="project-expand__body">
                  <p>
                    Customers shop from a React storefront while a separate admin workspace handles
                    orders, inventory, vouchers, wallets, finance and analytics. An Express API ties it
                    together with real-time order chat and notifications.
                  </p>
                  <ul className="feature-list">
                    {tokenationFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <ol className="architecture-flow">
                    {tokenationPillars.map((pillar) => (
                      <li key={pillar.title} className="architecture-step">
                        <h4>{pillar.title}</h4>
                        <p>{pillar.detail}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            </div>

            <div className="tokenation-visual" data-reveal data-reveal-y="36">
              <div className="tokenation-visual__arch" aria-hidden="true" />
              <div className="browser-frame browser-frame--paper browser-frame--tokenation">
                <div className="browser-frame__bar" aria-hidden="true">
                  <span className="browser-frame__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-frame__url">tokenation.shop</span>
                </div>
                <Image
                  src="/media/tokenation.webp"
                  alt="Tokenation storefront hero: Buy Digital Tokens Effortlessly, with featured product cards below"
                  width={1440}
                  height={900}
                  sizes="(max-width: 1023px) 92vw, 50vw"
                  className="browser-frame__image"
                />
              </div>
              <div className="tokenation-badge">
                <span className="tokenation-badge__mark" aria-hidden="true">
                  <LeafMark />
                </span>
                <span>
                  <small>Launched</small>
                  5 September 2026
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Smaller projects */}
        <div className="project-grid">
          {projectCards.map((project) => (
            <article
              key={project.id}
              className="project-card"
              data-reveal
              data-reveal-y="24"
              aria-labelledby={`project-${project.id}-title`}
            >
              <div className="project-card__media">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 700px) 92vw, (max-width: 1050px) 46vw, 31vw"
                  className="project-card__image"
                />
              </div>
              <div className="project-card__body">
                <span className={`project-card__kind project-card__kind--${project.tone}`}>
                  {project.kind}
                </span>
                <h3 id={`project-${project.id}-title`} className="project-card__title">
                  {project.title}
                </h3>
                <p className="project-card__sentence">{project.sentence}</p>
                <ul className="project-card__tags" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.links.length > 0 && (
                  <div className="project-card__links">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        className="project-card__link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.kind === "code" ? (
                          <GitHubIcon width={16} height={16} />
                        ) : null}
                        {link.label}
                        {link.kind === "code" ? null : <ArrowUpRight width={16} height={16} />}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
