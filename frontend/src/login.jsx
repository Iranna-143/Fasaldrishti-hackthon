import { useState } from "react";
import "./Login.css";

export default function Login({ onBack }) {
  const [isSignup, setIsSignup] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    alert(
      "This is a demo form. Login/signup will work after authentication is connected."
    );
  }

  return (
    <main className="login-page">
      <button className="back-button" onClick={onBack}>
        ← Back to home
      </button>

      <section className="login-card">
        <div className="login-logo">🌱</div>

        <h1>FasalDrishti AI</h1>
        <p className="login-subtitle">
          Smart farming starts with a healthier crop.
        </p>

        <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
        <p className="login-description">
          {isSignup
            ? "Join us to monitor your crops."
            : "Sign in to continue to your farmer dashboard."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <label>
              Full name
              <input type="text" placeholder="Enter your name" required />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              placeholder="farmer@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              minLength="6"
              required
            />
          </label>

          <button className="login-submit" type="submit">
            {isSignup ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="login-switch">
          {isSignup ? "Already have an account?" : "New to FasalDrishti?"}{" "}
          <button onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Sign in" : "Sign up"}
          </button>
        </p>
      </section>
    </main>
  );
}