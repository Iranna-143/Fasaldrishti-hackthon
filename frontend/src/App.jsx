import { useRef, useState } from "react";
import "./App.css";
import "./Results.css";
import Results from "./Results";
import Login from "./login";
import Dashboard from "./Dashboard";

export default function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [message, setMessage] = useState("");
  const fileInput = useRef(null);

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  }

  function clearImage() {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview("");
    setMessage("");

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  function handleAnalyze() {
    if (!image) {
      setMessage("Please upload a leaf photo first.");
      return;
    }

    setShowResults(true);
  }

  function handleScanAgain() {
    setShowResults(false);
    clearImage();
  }

  if (showLogin) {
    return <Login onBack={() => setShowLogin(false)} />;
  }

  if (showDashboard) {
    return (
      <Dashboard
        onBack={() => setShowDashboard(false)}
        onScan={() => setShowDashboard(false)}
      />
    );
  }

  if (showResults) {
    return (
      <Results
        image={image}
        onScanAgain={handleScanAgain}
      />
    );
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">🌱</span>
          <span>
            FasalDrishti<span className="brand-ai"> AI</span>
          </span>
        </a>

        <div className="nav-actions">
          <a className="nav-link" href="#scanner">
            Leaf Scanner <span>↗</span>
          </a>

          <button
            className="login-nav-button"
            type="button"
            onClick={() => setShowDashboard(true)}
          >
            Dashboard
          </button>

          <button
            className="login-nav-button"
            type="button"
            onClick={() => setShowLogin(true)}
          >
            Login / Sign up
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="live-dot" />
              SMART FARMING, MADE SIMPLE
            </div>

            <h1>
              <span className="healthier">Healthier crops.</span>
              <br />
              <span>Better harvests.</span>
            </h1>

            <p className="hero-description">
              Get a clearer view of your crop’s health. Upload a leaf photo
              and take the first step toward smarter farming.
            </p>

            <a className="primary-link" href="#scanner">
              Start leaf scan <span>→</span>
            </a>

            <div className="trust-note">
              <span>✓</span> Simple · Fast · Farmer-friendly
            </div>
          </div>

          <div className="hero-art" aria-label="Plant growing in a field">
            <div className="art-circle" />
            <div className="art-card">
              <div className="art-leaf">🌿</div>
              <div>
                <strong>Grow with confidence</strong>
                <p>Every leaf tells a story.</p>
              </div>
            </div>
            <div className="art-sun" />
            <div className="art-plant">🌱</div>
          </div>
        </section>

        <section className="scanner-section" id="scanner">
          <div className="section-heading">
            <span className="section-label">YOUR CROP HEALTH CHECK</span>
            <h2>Let’s look at your leaf</h2>
            <p>Choose a clear photo of a crop leaf to get started.</p>
          </div>

          <div className="upload-card">
            {!preview ? (
              <button
                className="upload-area"
                type="button"
                onClick={() => fileInput.current?.click()}
              >
                <span className="upload-icon">↑</span>
                <strong>Upload a leaf photo</strong>
                <span>Click to choose an image from your device</span>
                <span className="file-types">JPG, PNG, WEBP</span>
              </button>
            ) : (
              <div className="preview-area">
                <img src={preview} alt="Selected crop leaf" />

                <div className="preview-details">
                  <span className="preview-check">✓ Photo selected</span>
                  <strong>{image?.name}</strong>

                  <button
                    className="text-button"
                    type="button"
                    onClick={clearImage}
                  >
                    Remove photo
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInput}
              className="file-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <button
              className="analyze-button"
              type="button"
              disabled={!image}
              onClick={handleAnalyze}
            >
              Continue to analysis <span>→</span>
            </button>

            {message && <p className="status-message">{message}</p>}

            <p className="privacy-note">
              Use a clear, well-lit photo of the affected leaf.
            </p>
          </div>
        </section>

        <section className="steps-section">
          <div className="section-heading">
            <span className="section-label">HOW IT WORKS</span>
            <h2>Three simple steps</h2>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon">📷</div>
              <h3>Upload a photo</h3>
              <p>Choose a clear picture of a crop leaf.</p>
            </article>

            <article className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon">🔍</div>
              <h3>Check crop health</h3>
              <p>Our planned AI analysis will check the leaf image.</p>
            </article>

            <article className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon">🌱</div>
              <h3>Explore next steps</h3>
              <p>Review useful guidance for your crop.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>🌱 FasalDrishti AI</span>
        <span>Supporting smarter farming.</span>
      </footer>
    </div>
  );
}