import { sanitizeHttpUrl } from "../utils/url";
import { ArrowRightIcon } from "./Icons";

export function ContactCta({ company }) {
  const name = company.name || "Your Company";
  const email = company.email || "hello@yourcompany.com";
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `${name} — Demo Walkthrough Inquiry`
  )}`;

  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-card">
          <div className="cta-copy">
            <h2>
              {company.ctaHeading ||
                "Ready to build something tailored for your brand?"}
            </h2>
            <p>
              {company.ctaSubtext ||
                "Pick any demo above as a starting point, or get in touch to schedule a live walkthrough with our team."}
            </p>
          </div>

          <div className="cta-actions">
            <a href={mailtoHref} className="btn btn-primary">
              <span>{company.ctaButtonText || "Request a Walkthrough"}</span>
              <ArrowRightIcon size={16} />
            </a>

            {company.whatsappUrl && (
              <a
                href={sanitizeHttpUrl(company.whatsappUrl)}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
