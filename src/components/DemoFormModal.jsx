import { useEffect, useState } from "react";
import { CloseIcon, EyeIcon, EyeOffIcon, GlobeIcon, LockIcon, SoftwareIcon } from "./Icons";

const ACCENT_PRESETS = [
  "#6366f1",
  "#38bdf8",
  "#34d399",
  "#2dd4bf",
  "#fbbf24",
  "#a78bfa",
  "#f472b6"
];

function slugify(value) {
  return (value || "demo")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "demo";
}

export function DemoFormModal({ isOpen, initialDemo, existingIds, categories, onClose, onSave }) {
  const isEditing = Boolean(initialDemo);

  const [type, setType] = useState("website");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("Live Demo");
  const [description, setDescription] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [accent, setAccent] = useState("#6366f1");
  const [featured, setFeatured] = useState(false);

  // Software credentials (ignored/not required for websites)
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [credNote, setCredNote] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setShowPassword(false);

    if (initialDemo) {
      setType(initialDemo.type === "software" ? "software" : "website");
      setTitle(initialDemo.title || "");
      setUrl(initialDemo.url || "");
      setCategory(initialDemo.category || "");
      setStatus(initialDemo.status || "Live Demo");
      setDescription(initialDemo.description || "");
      setTagsText(Array.isArray(initialDemo.tags) ? initialDemo.tags.join(", ") : "");
      setAccent(initialDemo.accent || "#6366f1");
      setFeatured(Boolean(initialDemo.featured));
      setUserId(initialDemo.credentials?.userId || initialDemo.credentials?.username || "");
      setPassword(initialDemo.credentials?.password || "");
      setCredNote(initialDemo.credentials?.note || "");
    } else {
      setType("website");
      setTitle("");
      setUrl("");
      setCategory("");
      setStatus("Live Demo");
      setDescription("");
      setTagsText("");
      setAccent("#6366f1");
      setFeatured(false);
      setUserId("");
      setPassword("");
      setCredNote("");
    }
  }, [isOpen, initialDemo]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanUrl = url.trim();
    const cleanCategory = category.trim() || (type === "software" ? "Software" : "Website");

    if (!cleanTitle) {
      setError("Please enter a project title.");
      return;
    }

    let normalizedUrl = cleanUrl;
    if (normalizedUrl && !/^https?:\/\//i.test(normalizedUrl)) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    try {
      const parsed = new URL(normalizedUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        setError("URL must start with http:// or https://");
        return;
      }
      normalizedUrl = parsed.href;
    } catch {
      setError("Please enter a valid demo URL (e.g. https://demo.example.com).");
      return;
    }

    if (type === "software") {
      if (!userId.trim() || !password.trim()) {
        setError("User ID and Password are required when adding a Software demo.");
        return;
      }
    }

    let finalId = initialDemo?.id;
    if (!finalId) {
      const base = slugify(cleanTitle);
      finalId = base;
      let counter = 2;
      while (existingIds.includes(finalId)) {
        finalId = `${base}-${counter}`;
        counter += 1;
      }
    }

    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 4);

    const savedDemo = {
      id: finalId,
      type,
      title: cleanTitle,
      category: cleanCategory,
      status,
      url: normalizedUrl,
      description:
        description.trim() ||
        (type === "software"
          ? "Live software walkthrough environment."
          : "Live client website demo."),
      tags,
      featured,
      previewImage: initialDemo?.previewImage || "",
      accent,
      credentials:
        type === "software"
          ? {
              userId: userId.trim(),
              password: password.trim(),
              note: credNote.trim()
            }
          : null
    };

    onSave(savedDemo, isEditing);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="formModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="form-modal-shell">
        <div className="modal-header">
          <div className="modal-title-group">
            <h2 id="formModalTitle">
              {isEditing ? "Edit Demo Link" : "Add New Client Demo"}
            </h2>
          </div>
          <button
            type="button"
            className="icon-close"
            aria-label="Close form"
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form className="demo-form" onSubmit={handleSubmit}>
          {/* Type Switcher */}
          <div className="form-field">
            <span className="field-label">Demo Type</span>
            <div className="type-switcher" role="group" aria-label="Demo type">
              <button
                type="button"
                className={`type-option${type === "website" ? " active" : ""}`}
                onClick={() => {
                  setType("website");
                  setError("");
                }}
              >
                <GlobeIcon size={15} />
                <div>
                  <strong>Website</strong>
                  <span>No login credentials required</span>
                </div>
              </button>

              <button
                type="button"
                className={`type-option${type === "software" ? " active" : ""}`}
                onClick={() => {
                  setType("software");
                  setError("");
                }}
              >
                <SoftwareIcon size={15} />
                <div>
                  <strong>Software</strong>
                  <span>Save User ID &amp; Password</span>
                </div>
              </button>
            </div>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span className="field-label">Project Title *</span>
              <input
                type="text"
                className="field-input"
                placeholder={type === "software" ? "e.g. Acme ERP Portal" : "e.g. Acme Corporate Site"}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label className="form-field">
              <span className="field-label">Demo Link (URL) *</span>
              <input
                type="text"
                className="field-input"
                placeholder="https://demo.yourcompany.com/project"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </label>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span className="field-label">Industry / Category</span>
              <input
                type="text"
                className="field-input"
                list="category-suggestions"
                placeholder="e.g. E-Commerce, SaaS & Dashboards"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
              <datalist id="category-suggestions">
                {categories
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <option key={c} value={c} />
                  ))}
              </datalist>
            </label>

            <label className="form-field">
              <span className="field-label">Status</span>
              <select
                className="field-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Live Demo">Live Demo</option>
                <option value="Staging">Staging</option>
                <option value="Concept">Concept</option>
              </select>
            </label>
          </div>

          <label className="form-field">
            <span className="field-label">Short Description</span>
            <textarea
              className="field-input field-textarea"
              rows={2}
              placeholder="Briefly describe what this demo shows the client..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          {/* Conditional Software Credentials */}
          {type === "software" ? (
            <div className="software-cred-panel">
              <div className="software-cred-head">
                <LockIcon size={14} />
                <span>Software Login Credentials (Saved for Client Demos)</span>
              </div>

              <div className="form-grid-2">
                <label className="form-field">
                  <span className="field-label">User ID *</span>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="e.g. admin@demo.com or demo_user"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    autoComplete="off"
                  />
                </label>

                <label className="form-field">
                  <span className="field-label">Password *</span>
                  <div className="password-input-wrap">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="field-input"
                      placeholder="Enter demo password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
                    </button>
                  </div>
                </label>
              </div>

              <label className="form-field">
                <span className="field-label">Credential Note (optional)</span>
                <input
                  type="text"
                  className="field-input"
                  placeholder="e.g. Manager role with read-only sample data"
                  value={credNote}
                  onChange={(e) => setCredNote(e.target.value)}
                />
              </label>
            </div>
          ) : (
            <div className="website-no-cred-note">
              <GlobeIcon size={15} />
              <span>
                <strong>Website Demo:</strong> User ID and Password are not required and will not be shown.
              </span>
            </div>
          )}

          <div className="form-grid-2">
            <label className="form-field">
              <span className="field-label">Tags (comma-separated)</span>
              <input
                type="text"
                className="field-input"
                placeholder="e.g. Responsive, Dark UI, Fast Checkout"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
              />
            </label>

            <div className="form-field">
              <span className="field-label">Card Accent &amp; Highlight</span>
              <div className="accent-row">
                <div className="accent-swatches">
                  {ACCENT_PRESETS.map((swatch) => (
                    <button
                      key={swatch}
                      type="button"
                      className={`swatch-btn${accent === swatch ? " active" : ""}`}
                      style={{ backgroundColor: swatch }}
                      aria-label={`Select accent ${swatch}`}
                      onClick={() => setAccent(swatch)}
                    />
                  ))}
                </div>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                  />
                  <span>Featured</span>
                </label>
              </div>
            </div>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? "Save Changes" : "Save Demo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
