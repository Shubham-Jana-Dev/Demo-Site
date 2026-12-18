import { THEMES } from "../data/themes";
import { LinkIcon, PlusIcon, ThemeIcon } from "./Icons";

export function Header({
  company,
  themeId,
  onSelectTheme,
  onToggleTheme,
  onSharePortal,
  onAddDemo
}) {
  const name = company.name || "Your Company";
  const shortMark = company.shortMark || name.slice(0, 2).toUpperCase();
  const tagline = company.tagline || "Client Demo Showcase";
  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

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

        <div className="header-right">
          <div className="theme-controls" role="group" aria-label="Theme switcher">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              title={`Theme: ${activeTheme.label} — click to switch theme`}
              aria-label={`Switch theme (current: ${activeTheme.label})`}
            >
              <ThemeIcon themeId={themeId} size={15} />
              <span className="theme-toggle-text">Theme</span>
            </button>

            <select
              className="theme-select"
              aria-label="Choose theme"
              value={themeId}
              onChange={(e) => onSelectTheme(e.target.value)}
            >
              {THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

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
      </div>
    </header>
  );
}
