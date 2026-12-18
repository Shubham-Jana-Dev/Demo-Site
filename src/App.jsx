import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SITE_CONFIG } from "./data/demos";
import {
  DEFAULT_THEME_ID,
  THEMES,
  getNextThemeId,
  isValidTheme
} from "./data/themes";
import { copyToClipboard } from "./utils/url";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { DemoCard } from "./components/DemoCard";
import { PreviewModal } from "./components/PreviewModal";
import { DemoFormModal } from "./components/DemoFormModal";
import { ContactCta } from "./components/ContactCta";
import { Footer } from "./components/Footer";
import { DownloadIcon, GlobeIcon, SearchIcon, SoftwareIcon } from "./components/Icons";

const STORAGE_KEY = "client_demo_showcase_items_v1";
const THEME_STORAGE_KEY = "client_demo_showcase_theme_v1";

function loadInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && isValidTheme(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_THEME_ID;
}

function loadInitialDemos(fallbackDemos) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackDemos;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) => item && typeof item === "object" && typeof item.id === "string"
      );
    }
  } catch {
    // Ignore storage errors and fall back to config file
  }
  return fallbackDemos;
}

export default function App() {
  const company = SITE_CONFIG.company || {};
  const defaultDemos = useMemo(
    () => (Array.isArray(SITE_CONFIG.demos) ? SITE_CONFIG.demos : []),
    []
  );

  const [demos, setDemos] = useState(() => loadInitialDemos(defaultDemos));
  const [themeId, setThemeId] = useState(() => loadInitialTheme());
  const [hasSavedEdits, setHasSavedEdits] = useState(() => {
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const [typeFilter, setTypeFilter] = useState("all"); // "all" | "website" | "software"
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeDemo, setActiveDemo] = useState(null);
  const [formState, setFormState] = useState({ open: false, editingDemo: null });
  const [toastMessage, setToastMessage] = useState("");

  const searchInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text, successMsg) => {
      const ok = await copyToClipboard(text);
      showToast(ok ? successMsg : "Unable to copy automatically.");
    },
    [showToast]
  );

  const persistDemos = useCallback((nextDemos) => {
    setDemos(nextDemos);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextDemos));
      setHasSavedEdits(true);
    } catch {
      // Non-fatal if storage is blocked
    }
  }, []);

  // Sync active theme attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeId);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Ignore storage errors
    }
  }, [themeId]);

  // Sync document title & check ?demo=<id> deep-link on load
  useEffect(() => {
    const name = company.name || "Your Company";
    const tagline = company.tagline || "Client Demo Showcase";
    document.title = `${name} — ${tagline}`;

    const params = new URLSearchParams(window.location.search);
    const demoId = params.get("demo");
    if (demoId) {
      const match = demos.find((d) => d.id === demoId);
      if (match) setActiveDemo(match);
    }
    // Only check deep-link on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [company.name, company.tagline]);

  // '/' keyboard shortcut to focus search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === "/" &&
        !activeDemo &&
        !formState.open &&
        document.activeElement !== searchInputRef.current
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDemo, formState.open]);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(demos.map((d) => d.category).filter(Boolean))],
    [demos]
  );

  const liveCount = useMemo(
    () => demos.filter((d) => (d.status || "").toLowerCase().includes("live")).length,
    [demos]
  );

  const filteredDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demos.filter((demo) => {
      const demoType = demo.type === "software" ? "software" : "website";
      if (typeFilter !== "all" && demoType !== typeFilter) return false;
      if (category !== "All" && demo.category !== category) return false;
      if (!q) return true;
      const haystack = [
        demo.title,
        demo.category,
        demo.status,
        demoType,
        demo.description,
        ...(Array.isArray(demo.tags) ? demo.tags : [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [demos, typeFilter, category, query]);

  const hasActiveFilters =
    typeFilter !== "all" || category !== "All" || query.trim() !== "";

  const resetFilters = () => {
    setTypeFilter("all");
    setCategory("All");
    setQuery("");
  };

  const handleSaveDemo = (savedDemo, isEditing) => {
    const nextDemos = isEditing
      ? demos.map((item) => (item.id === savedDemo.id ? savedDemo : item))
      : [savedDemo, ...demos];

    persistDemos(nextDemos);
    setFormState({ open: false, editingDemo: null });
    showToast(
      isEditing
        ? `Updated "${savedDemo.title}"`
        : `Saved "${savedDemo.title}"${savedDemo.type === "software" ? " with credentials" : ""}`
    );
  };

  const handleDeleteDemo = (demo) => {
    const confirmed = window.confirm(`Remove "${demo.title}" from the showcase?`);
    if (!confirmed) return;
    const nextDemos = demos.filter((item) => item.id !== demo.id);
    persistDemos(nextDemos);
    if (activeDemo?.id === demo.id) setActiveDemo(null);
    showToast(`Removed "${demo.title}"`);
  };

  const handleResetDefaults = () => {
    const confirmed = window.confirm(
      "Reset the list back to the defaults in src/data/demos.js?"
    );
    if (!confirmed) return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setDemos(defaultDemos);
    setHasSavedEdits(false);
    resetFilters();
    showToast("Restored default demos from src/data/demos.js");
  };

  const handleExportConfig = () => {
    const exported = `export const SITE_CONFIG = ${JSON.stringify(
      { company, demos },
      null,
      2
    )};\n`;
    handleCopy(exported, "Copied full SITE_CONFIG to clipboard (paste into src/data/demos.js)");
  };

  const handleSelectTheme = useCallback(
    (nextThemeId) => {
      if (!isValidTheme(nextThemeId)) return;
      setThemeId(nextThemeId);
      const found = THEMES.find((t) => t.id === nextThemeId);
      if (found) showToast(`Switched to ${found.label} theme`);
    },
    [showToast]
  );

  const handleToggleTheme = useCallback(() => {
    const nextId = getNextThemeId(themeId);
    handleSelectTheme(nextId);
  }, [themeId, handleSelectTheme]);

  return (
    <>
      <div className="ambient-bg" aria-hidden="true" />

      <Header
        company={company}
        themeId={themeId}
        onSelectTheme={handleSelectTheme}
        onToggleTheme={handleToggleTheme}
        onSharePortal={() =>
          handleCopy(
            window.location.href.split("#")[0],
            "Portal link copied to clipboard"
          )
        }
        onAddDemo={() => setFormState({ open: true, editingDemo: null })}
      />

      <main id="top">
        <Hero
          company={company}
          totalCount={demos.length}
          liveCount={liveCount}
          categoryCount={Math.max(0, categories.length - 1)}
        />

        <section className="showcase" id="demos">
          <div className="container">
            <div className="toolbar">
              <div className="toolbar-filters">
                <div className="type-filter-group" role="group" aria-label="Filter by type">
                  <button
                    type="button"
                    className={`type-filter-btn${typeFilter === "all" ? " active" : ""}`}
                    onClick={() => setTypeFilter("all")}
                  >
                    All Types
                  </button>
                  <button
                    type="button"
                    className={`type-filter-btn${typeFilter === "website" ? " active" : ""}`}
                    onClick={() => setTypeFilter("website")}
                  >
                    <GlobeIcon size={13} />
                    <span>Websites</span>
                  </button>
                  <button
                    type="button"
                    className={`type-filter-btn${typeFilter === "software" ? " active" : ""}`}
                    onClick={() => setTypeFilter("software")}
                  >
                    <SoftwareIcon size={13} />
                    <span>Software</span>
                  </button>
                </div>

                <div
                  className="category-pills"
                  role="tablist"
                  aria-label="Filter demos by category"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={category === cat}
                      className={`filter-pill${category === cat ? " active" : ""}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="search-wrap">
                <SearchIcon size={16} className="search-icon" />
                <input
                  ref={searchInputRef}
                  type="search"
                  className="search-input"
                  placeholder="Search demos, industries, or features..."
                  aria-label="Search demos"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <kbd className="search-kbd" aria-hidden="true">
                  /
                </kbd>
              </div>
            </div>

            <div className="results-meta">
              <div className="results-left">
                <span>
                  {filteredDemos.length === demos.length
                    ? `Showing all ${demos.length} demos`
                    : `Showing ${filteredDemos.length} of ${demos.length} demos`}
                </span>
                {hasActiveFilters && (
                  <button type="button" className="reset-link" onClick={resetFilters}>
                    Clear filters
                  </button>
                )}
              </div>

              <div className="results-actions">
                <button
                  type="button"
                  className="meta-action-btn"
                  onClick={handleExportConfig}
                  title="Copy updated config to paste into src/data/demos.js"
                >
                  <DownloadIcon size={13} />
                  <span>Copy Config</span>
                </button>
                {hasSavedEdits && (
                  <button
                    type="button"
                    className="meta-action-btn"
                    onClick={handleResetDefaults}
                  >
                    Reset Defaults
                  </button>
                )}
              </div>
            </div>

            {filteredDemos.length > 0 ? (
              <div className="demo-grid">
                {filteredDemos.map((demo) => (
                  <DemoCard
                    key={demo.id}
                    demo={demo}
                    onPreview={setActiveDemo}
                    onCopyText={handleCopy}
                    onEdit={(target) =>
                      setFormState({ open: true, editingDemo: target })
                    }
                    onDelete={handleDeleteDemo}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon" aria-hidden="true">
                  <SearchIcon size={28} />
                </div>
                <h3>No matching demos found</h3>
                <p>Try another keyword, type filter, or add a new demo.</p>
                <div className="empty-actions">
                  {hasActiveFilters && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={resetFilters}
                    >
                      Show all demos
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setFormState({ open: true, editingDemo: null })}
                  >
                    Add New Demo
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <ContactCta company={company} />
      </main>

      <Footer company={company} />

      <PreviewModal
        demo={activeDemo}
        onClose={() => setActiveDemo(null)}
        onCopy={handleCopy}
      />

      <DemoFormModal
        isOpen={formState.open}
        initialDemo={formState.editingDemo}
        existingIds={demos.map((d) => d.id)}
        categories={categories}
        onClose={() => setFormState({ open: false, editingDemo: null })}
        onSave={handleSaveDemo}
      />

      <div
        className={`toast${toastMessage ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}
