import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Mcube Venture" },
      {
        name: "description",
        content:
          "Tell us where your venture stands and what support would make the next move clearer. Early conversations are treated with discretion.",
      },
      { property: "og:title", content: "Contact | Mcube Venture" },
      {
        property: "og:description",
        content:
          "Tell us where your venture stands and what support would make the next move clearer. Early conversations are treated with discretion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main>
      <div className="page-hero contact-hero">
        <div className="wrap">
          <span className="eyebrow">
            <span></span>Contact
          </span>
          <h1>
            Start with the idea.
            <br />
            <em>We’ll take it from there.</em>
          </h1>
          <p>
            Tell us where the venture stands and what support would make the next move clearer.
          </p>
        </div>
      </div>

      <section className="contact-section">
        <div className="wrap contact-grid">
          <aside>
            <span className="section-no">LET’S TALK</span>
            <h2>A useful first conversation starts with context.</h2>
            <p>
              Share the problem, what you have tested, your team and priorities for the next six
              to twelve months.
            </p>
            <div className="contact-points">
              <a href="mailto:hello@mcubeventure.com">✉ hello@mcubeventure.com</a>
              <span>⌖ Kathmandu, Nepal</span>
              <span>▣ Early conversations are treated with discretion.</span>
            </div>
          </aside>
          {submitted ? (
            <div className="form-card">
              <div className="success">
                <div style={{ fontSize: 58, color: "var(--azure)" }}>✓</div>
                <h2>Thank you.</h2>
                <p>
                  Your idea is now on our radar. We’ll review the enquiry and respond if there is
                  a potential fit.
                </p>
                <Link className="text-link dark" to="/">
                  Return home →
                </Link>
              </div>
            </div>
          ) : (
            <div className="form-card">
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div className="field-row">
                  <label>
                    Full name
                    <input required placeholder="Your name" />
                  </label>
                  <label>
                    Work email
                    <input required type="email" placeholder="you@company.com" />
                  </label>
                </div>
                <div className="field-row">
                  <label>
                    I am a
                    <select required>
                      <option value="">Select one</option>
                      <option>Founder</option>
                      <option>Investor</option>
                      <option>Organisation</option>
                    </select>
                  </label>
                  <label>
                    Venture stage
                    <select required>
                      <option value="">Select stage</option>
                      <option>Idea</option>
                      <option>Validation</option>
                      <option>MVP</option>
                      <option>Launched</option>
                      <option>Growing</option>
                    </select>
                  </label>
                </div>
                <label>
                  Support needed
                  <select required>
                    <option value="">Choose the closest fit</option>
                    <option>Venture building</option>
                    <option>Go-to-market</option>
                    <option>Fundraising</option>
                    <option>Market entry</option>
                    <option>Investment strategy</option>
                    <option>Advisory</option>
                  </select>
                </label>
                <label>
                  Tell us about the venture
                  <textarea
                    required
                    rows={5}
                    placeholder="What problem are you solving and where do you need support?"
                  ></textarea>
                </label>
                <label className="consent">
                  <input type="checkbox" required />
                  I agree to be contacted about this enquiry.
                </label>
                <button className="button button-navy">Submit your enquiry →</button>
              </form>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
