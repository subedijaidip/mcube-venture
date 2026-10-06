import { RichText, renderInline } from "@/components/rich-text";
import type { LegalDoc } from "@/lib/legal";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main>
      <section className="page-hero legal-hero">
        <div className="wrap legal-wrap">
          <span className="eyebrow">
            <span></span>Legal
          </span>
          <h1>
            {doc.title.before}
            <em>{doc.title.em}</em>
          </h1>
          <div className="legal-meta">
            <span>Last updated: {doc.updated}</span>
            <span>Effective: {doc.effective}</span>
          </div>
        </div>
      </section>

      <section className="section legal-section">
        <div className="wrap legal-wrap">
          <article className="legal-body">
            <RichText blocks={doc.body} numberedHeadings />
          </article>
          <aside className="legal-contact-box">
            <h2>{doc.contact.heading}</h2>
            {doc.contact.lines.map((line) => (
              <p key={line}>{renderInline(line)}</p>
            ))}
          </aside>
        </div>
      </section>
    </main>
  );
}
