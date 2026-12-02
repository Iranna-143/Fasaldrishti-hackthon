import "./Dashboard.css";

export default function Dashboard({ onBack, onScan }) {
  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <a className="dashboard-brand" href="#dashboard">
          🌱 FasalDrishti AI
        </a>

        <button className="dashboard-back" onClick={onBack}>
          ← Back to home
        </button>
      </header>

      <main className="dashboard-content">
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-label">FARMER DASHBOARD</span>
            <h1>Welcome, Farmer! 👋</h1>
            <p>Keep an eye on your crops and their health.</p>
          </div>

          <button className="dashboard-scan-button" onClick={onScan}>
            + Scan a leaf
          </button>
        </section>

        <section className="dashboard-stats">
          <article className="dashboard-stat-card">
            <span className="stat-icon">🌱</span>
            <p>Total scans</p>
            <h2>0</h2>
            <span className="stat-note">Your crop scan history</span>
          </article>

          <article className="dashboard-stat-card">
            <span className="stat-icon">🍃</span>
            <p>Healthy crops</p>
            <h2>—</h2>
            <span className="stat-note">No real analysis yet</span>
          </article>

          <article className="dashboard-stat-card">
            <span className="stat-icon">🔎</span>
            <p>Needs attention</p>
            <h2>—</h2>
            <span className="stat-note">No real analysis yet</span>
          </article>
        </section>

        <section className="dashboard-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-label">YOUR ACTIVITY</span>
              <h2>Recent scans</h2>
            </div>
          </div>

          <div className="dashboard-empty">
            <div className="empty-icon">📷</div>
            <h3>No scans yet</h3>
            <p>
              Upload a crop leaf photo to start checking your crop health.
            </p>
            <button onClick={onScan}>Scan your first leaf</button>
          </div>
        </section>

        <p className="dashboard-demo-note">
          This dashboard is a demo. Scan history and crop health data will
          appear after the backend and AI model are connected.
        </p>
      </main>
    </div>
  );
}