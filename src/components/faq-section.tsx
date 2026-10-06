import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { renderInline } from "@/components/rich-text";
import type { FaqContent } from "@/lib/faqs";

export function FaqSection({
  content,
  onCtaClick,
  className = "",
  showHead = true,
  children,
}: {
  content: FaqContent;
  /** Rendered below the CTA strip. */
  children?: ReactNode;
  /** Used when the CTA has no `to` path, e.g. to open a booking modal. */
  onCtaClick?: () => void;
  className?: string;
  /** Set false when the page hero already shows the eyebrow, title and intro. */
  showHead?: boolean;
}) {
  const baseId = useId();
  const [openKey, setOpenKey] = useState<string | null>("0-0");
  const { title, cta } = content;

  return (
    <section className={`section faq-section ${className}`.trim()}>
      <div className="wrap faq-wrap">
        {showHead ? (
          <div className="faq-head">
            <span className="faq-eyebrow">{content.eyebrow}</span>
            <h2>
              {title.before}
              <em>{title.em}</em>
              {title.after}
            </h2>
            <p>{content.intro}</p>
          </div>
        ) : null}

        {content.groups.map((group, gi) => (
          <div className="faq-group" key={group.title ?? gi}>
            {group.title ? (
              <div className="faq-category">
                <span className="faq-category-dot" aria-hidden="true" />
                {group.title}
              </div>
            ) : null}
            <div className="faq-list">
              {group.items.map((item, ii) => {
                const key = `${gi}-${ii}`;
                const open = openKey === key;
                const qId = `${baseId}-q-${key}`;
                const aId = `${baseId}-a-${key}`;
                return (
                  <div className={"faq-item" + (open ? " open" : "")} key={item.q}>
                    <h3 className="faq-q-heading">
                      <button
                        type="button"
                        className="faq-q"
                        id={qId}
                        aria-expanded={open}
                        aria-controls={aId}
                        onClick={() => setOpenKey(open ? null : key)}
                      >
                        {item.q}
                        <span className="faq-icon" aria-hidden="true">
                          <Plus size={18} strokeWidth={2.25} />
                        </span>
                      </button>
                    </h3>
                    <div className="faq-a" id={aId} role="region" aria-labelledby={qId} inert={!open}>
                      <div>
                        {item.a.map((para) => (
                          <p key={para}>{renderInline(para)}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className={`faq-cta faq-cta-${cta.tone}`}>
          <div className="faq-cta-text">
            {cta.eyebrow ? <span className="faq-cta-eyebrow">{cta.eyebrow}</span> : null}
            <h3>{cta.heading}</h3>
            <p>{cta.text}</p>
          </div>
          {cta.to ? (
            <Link to={cta.to} className={ctaButtonClass(cta.tone)}>
              {cta.label} →
            </Link>
          ) : (
            <button type="button" className={ctaButtonClass(cta.tone)} onClick={onCtaClick}>
              {cta.label} →
            </button>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function ctaButtonClass(tone: "light" | "dark") {
  return `button ${tone === "dark" ? "button-lime" : "button-navy"} faq-cta-btn`;
}
