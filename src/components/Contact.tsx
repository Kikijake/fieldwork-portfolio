import { navItems, site } from "@/content/site";
import { ContactScene } from "@/components/illustration/ContactScene";
import { CopyEmail } from "@/components/CopyEmail";
import {
  ArrowUpRight,
  DownloadIcon,
  GitHubIcon,
  LeafMark,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/Icons";

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__stage">
        <ContactScene />
        <div className="contact__grain" aria-hidden="true" />
        <div className="contact__wave" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none" focusable="false">
            <path
              d="M0 0 H1440 V22 C1260 58 1130 16 980 30 C820 46 720 72 540 46 C360 20 210 58 0 34 Z"
              fill="var(--color-cloud)"
            />
          </svg>
        </div>

        <div className="shell contact__layout">
        <div className="contact__card" data-reveal data-reveal-y="34">
          <p className="section-kicker">
            <LeafMark className="section-kicker__mark" />
            Contact
          </p>
          <h2 className="contact__title">Have something real worth building?</h2>
          <p className="contact__lede">
            I&apos;m open to full-time roles and freelance work. If you have a product, a platform or a
            stubborn problem that needs calm hands, send a note. I read everything myself.
          </p>

          <div className="contact__email-row">
            <a className="contact__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>

          <dl className="contact__details">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{site.location} · GMT+6:30</dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <span aria-hidden="true"> · </span>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </dd>
            </div>
            <div>
              <dt>CV</dt>
              <dd>
                <a href={site.cv} download>
                  Download PDF
                </a>
              </dd>
            </div>
          </dl>

          <div className="contact__actions">
            <a className="button button--ink" href={`mailto:${site.email}`}>
              Start a conversation
              <MailIcon width={18} height={18} />
            </a>
            <a className="text-link text-link--ink" href={site.cv} download>
              Download CV
              <DownloadIcon width={18} height={18} />
            </a>
          </div>
        </div>

          <p className="contact__aside-note" aria-hidden="true">
            The field is open.
            <span>Yangon · GMT+6:30</span>
          </p>
        </div>
      </div>

      <footer className="site-footer">
        <div className="shell site-footer__grid">
          <div className="site-footer__brand">
            <a className="brand brand--footer" href="#top" aria-label="Fieldwork — back to top">
              <LeafMark className="brand__mark" />
              <span className="brand__text">
                <span className="brand__name">Fieldwork</span>
                <span className="brand__sub">Ye Htet San</span>
              </span>
            </a>
            <p>
              Full-stack software engineer in Yangon, building for real people — from a gift for someone I
              love to software that businesses run on.
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Footer sections">
            <p className="site-footer__label">Explore</p>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-footer__col">
            <p className="site-footer__label">Connect</p>
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight width={14} height={14} />
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight width={14} height={14} />
            </a>
            <a href={site.cv} download>
              Download CV
            </a>
          </div>

          <div className="site-footer__meta">
            <div className="site-footer__socials">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email">
                <MailIcon />
              </a>
            </div>
            <a className="site-footer__top" href="#top">
              Back to top
              <ArrowUpRight width={16} height={16} />
            </a>
            <p className="site-footer__copy">
              © 2026 Ye Htet San.
              <br />
              Designed, illustrated and built in-house.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
