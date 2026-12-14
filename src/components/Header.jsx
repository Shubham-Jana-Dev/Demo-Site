import { LinkIcon, PlusIcon } from "./Icons";

export function Header({ company, onSharePortal, onAddDemo }) {
  const name = company.name || "Your Company";
  const shortMark = company.shortMark || name.slice(0, 2).toUpperCase();
  const tagline = company.tagline || "Client Demo Showcase";

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">{shortMark}</span>
          <span className="brand-text">
            <span className="brand-name">{name}</span>
            <span className="brand-tagline">{tagline}</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a href="#demos" className="nav-link">
            Demos
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onSharePortal}
            title="Copy showcase link"
          >
            <LinkIcon size={15} />
            <span className="hide-xs">Share Portal</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onAddDemo}
          >
            <PlusIcon size={15} />
            <span>Add Demo</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
