import { toolkitGroups } from "@/content/toolkit";
import { site } from "@/content/site";
import { DownloadIcon, LeafMark } from "@/components/ui/Icons";

function BotanicalSprig() {
  return (
    <svg className="toolkit__sprig" viewBox="0 0 260 210" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 190 C76 154 112 112 144 58" strokeWidth="2.4" />
        <path d="M75 152 C46 142 34 122 34 100 C60 110 76 128 75 152 Z" fill="currentColor" fillOpacity="0.12" strokeWidth="2" />
        <path d="M100 122 C128 122 150 112 166 92 C142 88 116 98 100 122 Z" fill="currentColor" fillOpacity="0.12" strokeWidth="2" />
        <path d="M116 96 C88 82 78 62 80 42 C104 54 118 72 116 96 Z" fill="currentColor" fillOpacity="0.12" strokeWidth="2" />
        <path d="M136 68 C158 68 178 58 192 42 C172 36 150 46 136 68 Z" fill="currentColor" fillOpacity="0.12" strokeWidth="2" />
        <path d="M144 58 C140 38 146 20 160 10 C168 28 164 46 144 58 Z" fill="currentColor" fillOpacity="0.14" strokeWidth="2" />
      </g>
      <g fill="var(--color-marigold)">
        <circle cx="164" cy="12" r="5" />
        <circle cx="192" cy="42" r="4" />
        <circle cx="34" cy="98" r="4.2" />
        <circle cx="80" cy="42" r="3.6" />
      </g>
      <g fill="var(--color-terracotta)" opacity="0.8">
        <circle cx="176" cy="24" r="2.2" />
        <circle cx="154" cy="34" r="2" />
        <circle cx="202" cy="28" r="2" />
      </g>
    </svg>
  );
}

export function Toolkit() {
  return (
    <section id="toolkit" className="toolkit">
      <div className="shell">
        <div className="toolkit__layout">
          <aside className="toolkit__aside">
            <div className="toolkit__sticky" data-reveal>
              <p className="section-kicker">
                <LeafMark className="section-kicker__mark" />
                Toolkit
              </p>
              <h2 className="section-title toolkit__title">Tools are the kit. Judgment does the work.</h2>
              <p className="toolkit__intro">
                A working selection from my day-to-day — the things I reach for to move from a rough brief
                to software people can rely on.
              </p>
              <BotanicalSprig />
              <a className="text-link toolkit__cv" href={site.cv} download>
                Full inventory in my CV
                <DownloadIcon width={18} height={18} />
              </a>
            </div>
          </aside>

          <div className="toolkit__groups">
            {toolkitGroups.map((group) => (
              <section key={group.name} className="toolkit-group" data-reveal>
                <div className="toolkit-group__head">
                  <LeafMark className="toolkit-group__mark" />
                  <h3>{group.name}</h3>
                </div>
                <p className="toolkit-group__note">{group.note}</p>
                <ul className="toolkit-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
