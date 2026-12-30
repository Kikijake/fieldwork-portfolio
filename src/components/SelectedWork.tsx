import Image from "next/image";
import { projectLinks, tokenationPillars } from "@/content/projects";
import { ZayosExplorer } from "@/components/ZayosExplorer";
import { ArrowUpRight, LeafMark } from "@/components/ui/Icons";

const zayosWorkstreams = [
  "Orders & payments",
  "Inventory & delivery",
  "Messenger & Telegram",
  "Subscription billing",
];

export function SelectedWork() {
  return (
    <section id="work" className="work section-paper">
      <div className="shell">
        <header className="work__header">
          <div data-reveal>
            <p className="section-kicker">
              <LeafMark className="section-kicker__mark" />
              Selected Work
            </p>
            <h2 className="section-title work__title">Work that has to hold up.</h2>
          </div>
          <p className="work__intro" data-reveal>
            A flagship SaaS platform built with a team, an independent product I launched, and client
            websites I built and looked after. Different scales, same habit: stay close to the real problem.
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
                ZayOS is a multi-tenant omnichannel commerce and business operations SaaS platform built at
                KME Solutions. I work across the product: turning market needs into order, inventory,
                payment, delivery and subscription workflows, and improving how the system handles real-time
                work.
              </p>
              <p data-reveal>
                My contribution is one part of a team product — from Messenger and Telegram integrations to
                event-driven order processing, inbox state, scheduling and production operations.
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
                <span className="project__role project__role--light">
                  Mid-Level Full Stack Software Engineer
                </span>
              </div>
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

              <div className="proof-chip proof-chip--a">
                <span className="proof-chip__num">20 → 1</span>
                <span className="proof-chip__text">legacy conversation updates → one detail refresh</span>
                <small>Controlled regression fixture</small>
              </div>
              <div className="proof-chip proof-chip--b">
                <span className="proof-chip__label">Order activity</span>
                <span className="proof-chip__text">one-second polling → event wake-ups</span>
              </div>
            </div>
          </div>

          <div className="zayos-workstreams" data-reveal>
            <span className="zayos-workstreams__label">What I work on</span>
            <ul>
              {zayosWorkstreams.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <ZayosExplorer />

          <p className="zayos-footnote">
            ZayOS is a team product developed at KME Solutions; these notes describe my contributions.
            Results shown come from controlled regression tests, not production benchmarks.
          </p>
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
                Tokenation is my own commercial digital product platform. I planned it, built it and
                launched it on 5 September 2026; it is live today with real users, and I own the
                architecture, development and production operations.
              </p>
              <p data-reveal>
                Customers shop from a React storefront while a separate admin workspace handles orders,
                inventory, vouchers, wallets, finance and analytics. An Express API ties it together with
                real-time order chat and notifications.
              </p>

              <ul className="feature-list" data-reveal>
                <li>Three-application monorepo: storefront, admin dashboard and REST API</li>
                <li>Digital fulfillment, vouchers, brand wallets and reporting</li>
                <li>WebSocket order chat with extensible messaging integrations</li>
                <li>Nginx, PM2 and Docker Compose in production</li>
              </ul>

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
                <span className="project__role">Creator &amp; Full Stack Software Engineer</span>
              </div>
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

          <div className="tokenation-architecture" data-reveal>
            <p className="tokenation-architecture__label">How it fits together</p>
            <ol className="architecture-flow">
              {tokenationPillars.map((pillar) => (
                <li key={pillar.title} className="architecture-step">
                  <h4>{pillar.title}</h4>
                  <p>{pillar.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* Thadar Wint Htal Logistics */}
        <article className="project project--tdwh" aria-labelledby="project-tdwh-title">
          <div className="tdwh-grid">
            <div className="tdwh-visual" data-reveal data-reveal-y="36">
              <div className="browser-frame browser-frame--paper browser-frame--soft">
                <div className="browser-frame__bar" aria-hidden="true">
                  <span className="browser-frame__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-frame__url">thadarwinthtallogistics.com</span>
                </div>
                <Image
                  src="/media/tdwh.webp"
                  alt="Thadar Wint Htal Logistics homepage with a cargo ship hero, service cards and latest news"
                  width={1440}
                  height={960}
                  sizes="(max-width: 1023px) 92vw, 54vw"
                  className="browser-frame__image"
                />
              </div>
              <span className="tdwh-caption">Corporate website · Admin CMS</span>
            </div>

            <div className="tdwh-copy">
              <div className="project__meta" data-reveal>
                <span className="project__type project__type--marigold">Freelance · Client work</span>
                <span>Next.js · NestJS · MySQL</span>
              </div>
              <h3 id="project-tdwh-title" className="project__title project__title--ink tdwh-title" data-reveal>
                Thadar Wint Htal Logistics
              </h3>
              <p className="project__tagline project__tagline--ink" data-reveal>
                A working website for a working logistics company.
              </p>
              <p data-reveal>
                I built a full-stack corporate website with a customer-facing site and an admin CMS for
                logistics services, portfolio and blog content. The work covered responsive pages, API
                integration, database-backed content management, deployment and maintenance.
              </p>
              <ul className="check-list" data-reveal>
                <li>Corporate website for services, portfolio and blog content</li>
                <li>Admin CMS backed by MySQL</li>
                <li>API integration, deployment and maintenance</li>
              </ul>
              <div className="project__actions" data-reveal>
                <a
                  className="button button--ink"
                  href={projectLinks.tdwh.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit the website
                  <ArrowUpRight width={18} height={18} />
                </a>
                <span className="project__role">Freelance Full Stack Developer</span>
              </div>
            </div>
          </div>
        </article>

        {/* Green Paradise */}
        <article className="project project--green" aria-labelledby="project-green-title">
          <div className="green-grid">
            <div className="green-copy">
              <div className="project__meta" data-reveal>
                <span className="project__type project__type--green">Freelance · Travel</span>
                <span>WordPress · Elementor</span>
              </div>
              <h3 id="project-green-title" className="project__title project__title--ink green-title" data-reveal>
                Green Paradise Travel Laos
              </h3>
              <p className="project__tagline project__tagline--ink" data-reveal>
                A travel site that feels like the destination.
              </p>
              <p data-reveal>
                Refined the UI/UX, developed new pages and maintained tour package content for a Laos-based
                travel company using WordPress and Elementor.
              </p>
              <div className="project__actions" data-reveal>
                <a
                  className="text-link text-link--ink"
                  href={projectLinks.greenParadise.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit greenparadisetravellaos.com
                  <ArrowUpRight width={18} height={18} />
                </a>
              </div>
            </div>

            <div className="green-visual" data-reveal data-reveal-y="36">
              <div className="browser-frame browser-frame--paper browser-frame--soft">
                <div className="browser-frame__bar" aria-hidden="true">
                  <span className="browser-frame__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-frame__url">greenparadisetravellaos.com</span>
                </div>
                <Image
                  src="/media/greenparadise.webp"
                  alt="Green Paradise Travel Laos homepage with a golden-hour river landscape and Discover the Magic of Laos headline"
                  width={1440}
                  height={960}
                  sizes="(max-width: 1023px) 92vw, 50vw"
                  className="browser-frame__image"
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
