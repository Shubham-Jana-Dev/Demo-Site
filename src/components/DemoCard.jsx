import { useState } from "react";
import {
  formatDisplayUrl,
  hexToRgba,
  sanitizeHttpUrl,
  statusClass
} from "../utils/url";
import {
  CopyIcon,
  EditIcon,
  ExternalLinkIcon,
  EyeIcon,
  EyeOffIcon,
  GlobeIcon,
  LockIcon,
  MonitorIcon,
  SoftwareIcon,
  TrashIcon
} from "./Icons";

export function DemoCard({ demo, onPreview, onCopyText, onEdit, onDelete }) {
  const [showPass, setShowPass] = useState(false);

  const safeUrl = sanitizeHttpUrl(demo.url);
  const isSoftware = demo.type === "software";
  const softAccent = hexToRgba(demo.accent, 0.22);
  const borderAccent = hexToRgba(demo.accent, 0.45);

  const userId = demo.credentials?.userId || demo.credentials?.username || "";
  const password = demo.credentials?.password || "";
  const hasCredentials = isSoftware && (userId || password);

  return (
    <article className="demo-card" id={`demo-${demo.id}`}>
      <div className="card-preview">
        <div className="browser-bar">
          <div className="browser-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-address">{formatDisplayUrl(safeUrl)}</div>
          <div className="browser-tools">
            <button
              type="button"
              className="bar-tool-btn"
              title="Edit demo"
              aria-label={`Edit ${demo.title}`}
              onClick={() => onEdit(demo)}
            >
              <EditIcon size={13} />
            </button>
            <button
              type="button"
              className="bar-tool-btn bar-tool-danger"
              title="Delete demo"
              aria-label={`Delete ${demo.title}`}
              onClick={() => onDelete(demo)}
            >
              <TrashIcon size={13} />
            </button>
          </div>
        </div>

        <div className="preview-visual">
          {demo.previewImage ? (
            <img src={demo.previewImage} alt={`${demo.title} preview`} loading="lazy" />
          ) : (
            <div
              className="preview-wireframe"
              style={{
                ...(softAccent ? { "--card-accent-soft": softAccent } : {}),
                ...(borderAccent ? { "--card-accent-border": borderAccent } : {})
              }}
            >
              <div className="wf-nav">
                <div className="wf-pill" />
                <div className="wf-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="wf-hero">
                <div className="wf-line-lg" />
                <div className="wf-line-sm" />
              </div>
              <div className="wf-cards">
                <div className="wf-box" />
                <div className="wf-box" />
                <div className="wf-box" />
              </div>
            </div>
          )}

          {demo.featured && <span className="featured-ribbon">Featured</span>}
        </div>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <div className="card-meta-left">
            <span className={`type-badge ${isSoftware ? "type-software" : "type-website"}`}>
              {isSoftware ? <SoftwareIcon size={12} /> : <GlobeIcon size={12} />}
              <span>{isSoftware ? "Software" : "Website"}</span>
            </span>
            <span className="category-label">{demo.category || "Showcase"}</span>
          </div>

          <span className={`status-badge ${statusClass(demo.status)}`}>
            {demo.status || "Live Demo"}
          </span>
        </div>

        <h3 className="card-title">{demo.title || "Untitled Demo"}</h3>
        <p className="card-desc">{demo.description || ""}</p>

        {Array.isArray(demo.tags) && demo.tags.length > 0 && (
          <div className="card-tags">
            {demo.tags.slice(0, 4).map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {hasCredentials && (
          <div className="card-cred-box">
            <div className="cred-box-header">
              <LockIcon size={13} />
              <span>Saved Software Credentials</span>
            </div>

            {userId && (
              <div className="cred-row">
                <span className="cred-key">User ID</span>
                <code className="cred-val">{userId}</code>
                <button
                  type="button"
                  className="cred-mini-btn"
                  title="Copy User ID"
                  onClick={() => onCopyText(userId, `Copied User ID for "${demo.title}"`)}
                >
                  Copy
                </button>
              </div>
            )}

            {password && (
              <div className="cred-row">
                <span className="cred-key">Password</span>
                <code className="cred-val">
                  {showPass ? password : "••••••••••"}
                </code>
                <div className="cred-btn-group">
                  <button
                    type="button"
                    className="cred-mini-btn"
                    title={showPass ? "Hide password" : "Show password"}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    onClick={() => setShowPass((prev) => !prev)}
                  >
                    {showPass ? <EyeOffIcon size={12} /> : <EyeIcon size={12} />}
                  </button>
                  <button
                    type="button"
                    className="cred-mini-btn"
                    title="Copy Password"
                    onClick={() =>
                      onCopyText(password, `Copied password for "${demo.title}"`)
                    }
                  >
                    Copy
                  </button>
                </div>
              </div>
            )}

            {demo.credentials?.note && (
              <p className="cred-box-note">{demo.credentials.note}</p>
            )}
          </div>
        )}

        <div className="card-actions">
          <a
            className="btn btn-primary btn-sm"
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Open Live Demo</span>
            <ExternalLinkIcon size={14} />
          </a>

          <button
            type="button"
            className="icon-btn"
            title="Quick device preview"
            aria-label={`Preview ${demo.title}`}
            onClick={() => onPreview(demo)}
          >
            <MonitorIcon size={15} />
          </button>

          <button
            type="button"
            className="icon-btn"
            title="Copy demo URL"
            aria-label={`Copy link for ${demo.title}`}
            onClick={() => onCopyText(safeUrl, `Copied link for "${demo.title}"`)}
          >
            <CopyIcon size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
