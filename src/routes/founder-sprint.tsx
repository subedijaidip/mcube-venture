import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Check, Plus, ShieldCheck, X } from "lucide-react";
import { canonicalLink, pageMeta } from "@/lib/seo";
import {
  SPRINT_EMAIL,
  SPRINT_PRICE,
  empathyQuotes,
  priceFeatures,
  rs,
  sprintDeliverables,
  sprintFaqs,
  sprintNonPromises,
  sprintOutcomes,
  sprintPaymentMethods,
  sprintProblems,
  sprintProcess,
  sprintPromises,
  sprintStages,
  sprintTerms,
  sprintTestimonials,
  type SprintPaymentMethod,
} from "@/lib/founder-sprint";

const PATH = "/founder-sprint";

export const Route = createFileRoute("/founder-sprint")({
  head: () => ({
    meta: pageMeta({
      title: "Founder Sprint: Pitch Deck + GTM in 21 Days | mcubeventure",
      description:
        "Built for Nepali founders running out of runway. Get an investor-ready pitch deck and 90-day go-to-market plan in 21 days. Rs 24,976 + VAT. 50/50 payment.",
      socialTitle: "The Founder Sprint: 21 days from messy to investor-ready.",
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
  }),
  component: FounderSprintPage,
});

function useModalLock(open: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onEscape]);
}

function CheckList({ items, className }: { items: readonly string[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item}>
          <Check size={16} strokeWidth={3} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function FounderSprintPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const openBooking = () => setBookingOpen(true);

  return (
    <main className="fs-page">
      <section className="page-hero fs-hero">
        <div className="wrap fs-hero-grid">
          <div>
            <h1>
              <span className="eyebrow fs-kicker">
                <span></span>Founder Sprint
              </span>
              Get investor-ready in <em>21 days.</em>
            </h1>
            <p>
              A pitch deck that gets meetings. A go-to-market plan that gets customers. Done with
              you, not for you, so you actually understand your own business when an investor
              asks.
            </p>
            <button type="button" className="button button-lime" onClick={openBooking}>
              Get My GTM →
            </button>
          </div>

          <div className="fs-price-card">
            <div className="fs-price-label">Complete Sprint</div>
            <div className="fs-price-main">
              <span>Rs</span>
              <strong>{SPRINT_PRICE.subtotal.toLocaleString("en-IN")}</strong>
            </div>
            <div className="fs-price-vat">
              + 13% VAT. Total <b>{rs(SPRINT_PRICE.total)}</b>
            </div>
            <CheckList items={priceFeatures} className="fs-checks" />
            <button type="button" className="button button-navy fs-block" onClick={openBooking}>
              Book Your Slot →
            </button>
          </div>
        </div>
      </section>

      <section className="section fs-empathy">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">WE KNOW WHY YOU'RE HERE</span>
            <h2>
              You didn't start your company to <em>beg for money.</em>
            </h2>
            <p>
              But here you are. Pitching, waiting, running out of time. We've heard every version
              of this story. Yours is not unique, and it's not your fault.
            </p>
          </div>
          <div className="fs-grid-3">
            {empathyQuotes.map((q) => (
              <figure className="fs-quote" key={q.who}>
                <span className="fs-quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{q.quote}</blockquote>
                <figcaption>{q.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section fs-problem">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">SOUND FAMILIAR?</span>
            <h2>
              You have a real business. But the wrong <em>story.</em>
            </h2>
            <p>
              Most Nepali founders don't get funded. Not because the idea is weak, but because the
              pitch and plan aren't ready for the room.
            </p>
          </div>
          <div className="fs-grid-3">
            {sprintProblems.map((p) => (
              <article className="fs-card" key={p.title}>
                <span className="fs-problem-icon" aria-hidden="true">
                  <X size={20} strokeWidth={2.5} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section fs-deliverables">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">WHAT YOU GET</span>
            <h2>
              Two deliverables. One <em>clear</em> outcome.
            </h2>
            <p>
              Everything is built with you, in the open, over 21 days. No black boxes. No handoffs
              to juniors.
            </p>
          </div>
          <div className="fs-grid-2">
            {sprintDeliverables.map((d, i) => (
              <article className={"fs-deliverable" + (i ? " fs-deliverable-alt" : "")} key={d.no}>
                <span className="fs-deliverable-no">{d.no}</span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
                <CheckList items={d.items} className="fs-checks" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section fs-process">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">THE PROCESS</span>
            <h2>
              21 days from messy to <em>investor&#8209;ready.</em>
            </h2>
          </div>
          <ol className="fs-timeline">
            {sprintProcess.map((step) => (
              <li key={step.day}>
                <span className="fs-day">{step.day}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
          <p className="fs-process-note">
            <b>Total time investment:</b> About 12 hours of your time. We handle the rest.
          </p>
        </div>
      </section>

      <section className="section fs-outcomes">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">BY THE END</span>
            <h2>
              You walk away with <em>everything</em> you need.
            </h2>
            <p>Not templates. Not ideas. Actual assets you can use this week.</p>
          </div>
          <ul className="fs-outcome-grid">
            {sprintOutcomes.map((o) => (
              <li key={o}>
                <span className="fs-outcome-check" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section fs-testimonials">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">FOUNDERS WE'VE WORKED WITH</span>
            <h2>
              Real results from <em>real</em> founders.
            </h2>
          </div>
          <div className="fs-grid-3">
            {sprintTestimonials.map((t) => (
              <figure className="fs-testimonial" key={t.name}>
                <span className="fs-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className="fs-avatar" aria-hidden="true">
                    {t.name[0]}
                  </span>
                  <span>
                    <b>{t.name}</b>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section fs-honesty">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">THE HONEST PART</span>
            <h2>
              What we promise. What we <em>don't.</em>
            </h2>
            <p>Nepal has enough people promising shortcuts to funding. We're not one of them.</p>
          </div>
          <div className="fs-grid-2">
            <div className="fs-honesty-col fs-yes">
              <h3>
                <Check size={22} strokeWidth={2.5} aria-hidden="true" />
                What we promise
              </h3>
              <CheckList items={sprintPromises} className="fs-checks" />
            </div>
            <div className="fs-honesty-col fs-no">
              <h3>
                <X size={22} strokeWidth={2.5} aria-hidden="true" />
                What we don't promise
              </h3>
              <ul className="fs-checks">
                {sprintNonPromises.map((item) => (
                  <li key={item}>
                    <X size={16} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="fs-final" id="book">
        <div className="wrap">
          <div className="fs-final-card">
            <h2>
              Rs 24,976 is one month of runway. <em>Spend it well.</em>
            </h2>
            <p>
              You're going to spend this month's money on something. Do you want another month of
              guessing, or a deck and a plan that change the conversation?
            </p>
            <div className="fs-final-box">
              <div>
                <div className="fs-price-label">21-Day Founder Sprint</div>
                <div className="fs-price-main">
                  <span>Rs</span>
                  <strong>{SPRINT_PRICE.subtotal.toLocaleString("en-IN")}</strong>
                </div>
                <div className="fs-price-vat">+ 13% VAT. Total {rs(SPRINT_PRICE.total)}</div>
                <div className="fs-split">
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                  Split: {rs(SPRINT_PRICE.firstInstallment)} now +{" "}
                  {rs(SPRINT_PRICE.secondInstallment)} on delivery
                </div>
              </div>
              <div className="fs-final-actions">
                <button type="button" className="button button-lime" onClick={openBooking}>
                  Book Your Slot →
                </button>
                <a className="button fs-ghost" href={`mailto:${SPRINT_EMAIL}?subject=Founder%20Sprint`}>
                  Email us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section fs-faq">
        <div className="wrap">
          <div className="fs-head">
            <span className="section-no">QUESTIONS</span>
            <h2>
              Before you <em>book.</em>
            </h2>
          </div>
          <FaqList />
          <p className="fs-vat-badge">
            <ShieldCheck size={16} aria-hidden="true" />
            PAN/VAT Registered · Nepal
          </p>
        </div>
      </section>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        agreed={agreed}
        setAgreed={setAgreed}
        onOpenTerms={() => setTermsOpen(true)}
        termsOpen={termsOpen}
      />
      <TermsModal
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
        agreed={agreed}
        setAgreed={setAgreed}
      />
    </main>
  );
}

function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="fs-faq-list">
      {sprintFaqs.map((f, i) => {
        const open = openIndex === i;
        return (
          <div className={"fs-faq-item" + (open ? " open" : "")} key={f.q}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`fs-faq-${i}`}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              {f.q}
              <Plus size={20} aria-hidden="true" />
            </button>
            <div className="fs-faq-a" id={`fs-faq-${i}`} hidden={!open}>
              <p>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

type BookingModalProps = {
  open: boolean;
  onClose: () => void;
  agreed: boolean;
  setAgreed: (v: boolean) => void;
  onOpenTerms: () => void;
  termsOpen: boolean;
};

function BookingModal({ open, onClose, agreed, setAgreed, onOpenTerms, termsOpen }: BookingModalProps) {
  const [method, setMethod] = useState<SprintPaymentMethod>("esewa");
  const [mailto, setMailto] = useState<string | null>(null);

  useModalLock(open && !termsOpen, onClose);

  if (!open) return null;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const methodName = sprintPaymentMethods.find((m) => m.id === method)?.name ?? method;
    const body = [
      "Founder Sprint booking request",
      "",
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
      `Phone: ${field("phone")}`,
      `Startup: ${field("company")}`,
      `Stage: ${field("stage")}`,
      `Payment preference: ${methodName}`,
      "",
      `Total: ${rs(SPRINT_PRICE.total)} (${rs(SPRINT_PRICE.firstInstallment)} now + ${rs(SPRINT_PRICE.secondInstallment)} on delivery)`,
      `Terms accepted: ${new Date().toISOString()}`,
    ].join("\n");
    const href = `mailto:${SPRINT_EMAIL}?subject=${encodeURIComponent(
      `Founder Sprint booking: ${field("company")}`,
    )}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    window.location.href = href;
  };

  const close = () => {
    setMailto(null);
    onClose();
  };

  return (
    <div className="modal open fs-modal" role="dialog" aria-modal="true" aria-labelledby="fs-book-title" onClick={close}>
      <div className="modal-box fs-modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close" onClick={close}>
          ×
        </button>

        {mailto ? (
          <div className="fs-success">
            <span className="fs-outcome-check" aria-hidden="true">
              <Check size={18} strokeWidth={3} />
            </span>
            <h3 id="fs-book-title">Almost done.</h3>
            <p>
              Your email app should have opened with your booking details. Send it and we'll
              confirm within 4 hours with your payment link.
            </p>
            <a className="button button-navy" href={mailto}>
              Open the email again
            </a>
            <p className="fs-modal-note">
              Nothing opened? Email us at <a href={`mailto:${SPRINT_EMAIL}`}>{SPRINT_EMAIL}</a>.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="fs-form">
            <h3 id="fs-book-title">Book Your Sprint</h3>
            <p>Fill the details below. We'll confirm within 4 hours and send you the payment link.</p>

            <div className="fs-price-strip">
              <div>
                <span>21-Day Founder Sprint</span>
                <span>{rs(SPRINT_PRICE.subtotal)}</span>
              </div>
              <div>
                <span>VAT (13%)</span>
                <span>{rs(SPRINT_PRICE.vat)}</span>
              </div>
              <div className="fs-total">
                <span>Total</span>
                <b>{rs(SPRINT_PRICE.total)}</b>
              </div>
              <div className="fs-split-row">
                <span>Split payment available</span>
                <span>
                  {rs(SPRINT_PRICE.firstInstallment)} + {rs(SPRINT_PRICE.secondInstallment)}
                </span>
              </div>
            </div>

            <label>
              Full Name
              <input name="name" required placeholder="e.g., Aayush Thapa" autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
            </label>
            <label>
              Phone (Nepali)
              <input name="phone" type="tel" required placeholder="+977 98XXXXXXXX" autoComplete="tel" />
            </label>
            <label>
              Startup / Business Name
              <input name="company" required placeholder="e.g., Motherhood GPS" autoComplete="organization" />
            </label>
            <label>
              Where are you now?
              <select name="stage" defaultValue={sprintStages[0]}>
                {sprintStages.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>

            <fieldset className="fs-pay">
              <legend>Payment preference</legend>
              {sprintPaymentMethods.map((m) => (
                <label key={m.id} className={"fs-pay-option" + (method === m.id ? " selected" : "")}>
                  <input
                    type="radio"
                    name="method"
                    value={m.id}
                    checked={method === m.id}
                    onChange={() => setMethod(m.id)}
                  />
                  <span className={"fs-pay-logo fs-pay-" + m.id}>{m.logo}</span>
                  <span className="fs-pay-info">
                    <b>{m.name}</b>
                    <small>{m.note}</small>
                  </span>
                </label>
              ))}
            </fieldset>

            <label className="fs-terms-check">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <span>
                I agree to the{" "}
                <button type="button" className="fs-link" onClick={onOpenTerms}>
                  Terms &amp; Conditions
                </button>
                , including the payment and refund policy. I understand this is a professional
                service and results depend on my participation.
              </span>
            </label>

            <button type="submit" className="button button-navy fs-block" disabled={!agreed}>
              Confirm Booking: {rs(SPRINT_PRICE.total)}
            </button>
            <p className="fs-modal-note">
              50% advance, 50% on delivery. Full refund available after first session.
              <br />
              We'll respond within 4 hours during business days.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function TermsModal({
  open,
  onClose,
  agreed,
  setAgreed,
}: {
  open: boolean;
  onClose: () => void;
  agreed: boolean;
  setAgreed: (v: boolean) => void;
}) {
  useModalLock(open, onClose);

  if (!open) return null;

  return (
    <div className="modal open fs-modal fs-terms" role="dialog" aria-modal="true" aria-labelledby="fs-terms-title" onClick={onClose}>
      <div className="modal-box fs-terms-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h2 id="fs-terms-title">Terms &amp; Conditions</h2>
        <span className="fs-terms-updated">Last updated: 29 September 2026</span>
        <p>
          These Terms and Conditions ("Terms") govern your use of the 21-Day Founder Sprint service
          ("Service") provided by mcubeventure.com ("Company", "we", "us", or "our"). By booking the
          Service, you ("Client", "you") agree to these Terms.
        </p>
        {sprintTerms.map((section) => (
          <section key={section.heading}>
            <h3>{section.heading}</h3>
            {section.blocks.map((block, i) =>
              block.list ? (
                <ul key={i}>
                  {block.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : block.highlight ? (
                <p key={i} className="fs-terms-highlight">
                  {block.highlight}
                </p>
              ) : (
                <p key={i}>{block.p}</p>
              ),
            )}
          </section>
        ))}
        <label className="fs-terms-check fs-terms-accept">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span>
            I have read and agree to the Terms &amp; Conditions, including the refund policy and
            limitation of liability.
          </span>
        </label>
      </div>
    </div>
  );
}
