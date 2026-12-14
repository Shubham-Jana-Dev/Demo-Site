export function Footer({ company }) {
  const email = company.email || "hello@yourcompany.com";

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-company">{company.name || "Your Company"}</span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span>{company.location || "Remote"}</span>
        </div>

        <div className="footer-right">
          <a href={`mailto:${email}`}>{email}</a>
          {company.phone && (
            <>
              <span className="footer-sep" aria-hidden="true">
                ·
              </span>
              <span>{company.phone}</span>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
