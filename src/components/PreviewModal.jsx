import { useEffect, useState } from "react";
import { sanitizeHttpUrl, statusClass } from "../utils/url";
import { CloseIcon, ExternalLinkIcon, EyeIcon, EyeOffIcon } from "./Icons";

const VIEWPORTS = [
  { id: "desktop", label: "Desktop", title: "Desktop view" },
  { id: "tablet", label: "Tablet", title: "Tablet view (768px)" },
  { id: "mobile", label: "Mobile", title: "Mobile view (375px)" }
];

export function PreviewModal({ demo, onClose, onCopy }) {
  const [viewport, setViewport] = useState("desktop");
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    setViewport("desktop");
    setShowPass(false);
  }, [demo?.id]);

  useEffect(() => {
    if (!demo) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [demo, onClose]);

  if (!demo) return null;

  const safeUrl = sanitizeHttpUrl(demo.url);
  const isSoftware = demo.type === "software";
  const userId = demo.credentials?.userId || demo.credentials?.username || "";
  const password = demo.credentials?.password || "";
  const hasCredentials = isSoftware && (userId || password);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-shell">
        <div className="modal-header">
          <div className="modal-title-group">
            <span className={`status-badge ${statusClass(demo.status)}`}>
              {demo.status || "Live Demo"}
            </span>
            <h2 id="modalTitle">{demo.title || "Demo Preview"}</h2>
            <span className="modal-url">{safeUrl}</span>
          </div>

          <div className="modal-controls">
            <div className="viewport-switcher" role="group" aria-label="Preview viewport size">
              {VIEWPORTS.map((vp) => (
                <button
                  key={vp.id}
                  type="button"
                  title={vp.title}
                  className={`vp-btn${viewport === vp.id ? " active" : ""}`}
                  onClick={() => setViewport(vp.id)}
                >
                  {vp.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onCopy(safeUrl, `Copied link for "${demo.title}"`)}
            >
              Copy Link
            </button>

            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Open Live</span>
              <ExternalLinkIcon size={14} />
            </a>

            <button
              type="button"
              className="icon-close"
              aria-label="Close preview"
              onClick={onClose}
            >
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        {hasCredentials && (
          <div className="modal-credentials">
            <span className="cred-label">Software Login:</span>
            <span className="cred-item">
              User ID: <code>{userId || "—"}</code>{" "}
              {userId && (
                <button
                  type="button"
                  className="cred-copy"
                  onClick={() => onCopy(userId, "Copied software User ID")}
                >
                  Copy
                </button>
              )}
            </span>
            <span className="cred-item">
              Pass: <code>{showPass ? password : "••••••••••"}</code>{" "}
              {password && (
                <>
                  <button
                    type="button"
                    className="cred-copy"
                    aria-label={showPass ? "Hide password" : "Show password"}
                    onClick={() => setShowPass((prev) => !prev)}
                  >
                    {showPass ? <EyeOffIcon size={12} /> : <EyeIcon size={12} />}
                  </button>
                  <button
                    type="button"
                    className="cred-copy"
                    onClick={() => onCopy(password, "Copied software password")}
                  >
                    Copy
                  </button>
                </>
              )}
            </span>
            {demo.credentials?.note && (
              <span className="cred-note">{demo.credentials.note}</span>
            )}
          </div>
        )}

        <div className="modal-stage">
          <div className={`iframe-wrap viewport-${viewport}`}>
            <iframe
              src={safeUrl}
              title={`${demo.title} live preview`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="modal-footer-note">
          <span>
            If the target site blocks embedded previews (X-Frame-Options), use{" "}
            <strong>Open Live</strong> to view it in a dedicated tab.
          </span>
        </div>
      </div>
    </div>
  );
}
