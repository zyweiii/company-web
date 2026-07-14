import { BrandMark } from "./BrandMark";
import { ArrowIcon } from "./Icons";

export function ContactFooter({ companyName, contact, footer, newWindowLabel }) {
  return (
    <>
      <section className="contact-band" id="contact">
        <div>
          <span aria-hidden="true" className="section-index">06</span>
          <h2>{contact.title}</h2>
          <span aria-hidden="true" className="accent-rule" />
          <p>{contact.description}</p>
          <dl className="pending-details">
            {contact.pendingDetails.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="contact-band__links">
          {contact.brandLinks.map((link) => (
            <a href={link.url} key={link.url} rel="noreferrer" target="_blank">
              <span>{link.label}</span>
              <span className="sr-only">（{newWindowLabel}）</span>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a aria-label={footer.backToTop} className="wordmark" href="#top">
          <BrandMark className="wordmark__mark" />
          <span>{companyName}</span>
        </a>
        <nav aria-label={footer.legalNavLabel}>
          {footer.legalLinks.map((link) =>
            link.href ? (
              <a href={link.href} key={link.label}>{link.label}</a>
            ) : (
              <span className="site-footer__pending" key={link.label}>{link.label}</span>
            ),
          )}
        </nav>
        <p>{footer.registrationPlaceholder}</p>
      </footer>
    </>
  );
}
