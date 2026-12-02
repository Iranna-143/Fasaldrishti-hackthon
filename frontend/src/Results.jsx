export default function Results({ image, onScanAgain }) {
  return (
    <main className="results-page">
      <header className="results-header">
        <a className="brand" href="#home">
          🌱 FasalDrishti AI
        </a>
      </header>

      <section className="results-content">
        <p className="section-label">YOUR CROP HEALTH CHECK</p>

        <h1>Scan results</h1>

        <p className="results-subtitle">
          Your leaf photo has been uploaded successfully.
        </p>

        {image && (
          <img
            className="results-image"
            src={URL.createObjectURL(image)}
            alt="Uploaded crop leaf"
          />
        )}

        <div className="result-card">
          <p className="result-label">Demo screening result</p>
          <h2>Tomato — Early Blight</h2>

          <p>
            This is an example result for testing the website. It is not an
            actual diagnosis of your uploaded leaf.
          </p>

          <div className="confidence">
            <span>Demo confidence</span>
            <strong>87%</strong>
          </div>

          <div className="confidence-bar">
            <div />
          </div>
        </div>

        <div className="result-card">
          <h2>Suggested next steps</h2>

          <ul>
            <li>Inspect nearby plants for similar symptoms.</li>
            <li>Avoid overhead watering when possible.</li>
            <li>Ask a local agricultural expert if symptoms spread.</li>
          </ul>
        </div>

        <button className="analyze-button" onClick={onScanAgain}>
          Scan another leaf
        </button>
      </section>
    </main>
  );
}