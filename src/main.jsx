import { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "24px",
            background: "#080a0f",
            color: "#f3f5f9",
            fontFamily: "system-ui, sans-serif"
          }}
        >
          <div
            style={{
              maxWidth: "460px",
              padding: "28px",
              borderRadius: "16px",
              background: "#0f131c",
              border: "1px solid rgba(255,255,255,0.14)"
            }}
          >
            <h2 style={{ margin: "0 0 8px", fontSize: "19px" }}>
              Something went wrong loading the showcase
            </h2>
            <p style={{ margin: "0 0 16px", color: "#98a2b3", fontSize: "14px" }}>
              {this.state.error?.message || "Unexpected render error."}
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  window.localStorage.removeItem("client_demo_showcase_items_v1");
                } catch {
                  // ignore
                }
                window.location.reload();
              }}
              style={{
                padding: "10px 16px",
                borderRadius: "8px",
                border: "none",
                background: "#6366f1",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Reset Saved Data &amp; Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
