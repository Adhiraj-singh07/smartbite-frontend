import React, { useState } from "react";

function AuthPage({ onLogin, onSignup }) {
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loginForm, setLoginForm] = useState({
    mobile: "",
    password: ""
  });

  const [signupForm, setSignupForm] = useState({
    name: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    resetMessages();
    const response = onLogin(loginForm.mobile.trim(), loginForm.password);
    if (response.success) {
      setSuccess("Login successful. Redirecting...");
      return;
    }
    setError(response.message);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    resetMessages();
    const response = onSignup(signupForm);
    if (response.success) {
      setSuccess("Account created successfully. Please login.");
      setMode("login");
      setSignupForm({
        name: "",
        mobile: "",
        password: "",
        confirmPassword: ""
      });
      return;
    }
    setError(response.message);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>SmartBite</h1>
          <p>Fresh food. Fast delivery. Secure ordering.</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab-btn ${mode === "login" ? "active" : ""}`}
            onClick={() => {
              resetMessages();
              setMode("login");
            }}
            type="button"
          >
            Login
          </button>
          <button
            className={`auth-tab-btn ${mode === "signup" ? "active" : ""}`}
            onClick={() => {
              resetMessages();
              setMode("signup");
            }}
            type="button"
          >
            Sign Up
          </button>
        </div>

        {error && <div className="auth-msg auth-error">{error}</div>}
        {success && <div className="auth-msg auth-success">{success}</div>}

        {mode === "login" ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <input
              type="tel"
              placeholder="Mobile Number"
              value={loginForm.mobile}
              onChange={(e) =>
                setLoginForm((prev) => ({
                  ...prev,
                  mobile: e.target.value.replace(/\D/g, "").slice(0, 10)
                }))
              }
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm((prev) => ({
                  ...prev,
                  password: e.target.value
                }))
              }
              required
            />
            <button type="submit" className="auth-submit-btn">
              Login
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleSignupSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={signupForm.name}
              onChange={(e) =>
                setSignupForm((prev) => ({
                  ...prev,
                  name: e.target.value
                }))
              }
              required
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              value={signupForm.mobile}
              onChange={(e) =>
                setSignupForm((prev) => ({
                  ...prev,
                  mobile: e.target.value.replace(/\D/g, "").slice(0, 10)
                }))
              }
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={signupForm.password}
              onChange={(e) =>
                setSignupForm((prev) => ({
                  ...prev,
                  password: e.target.value
                }))
              }
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={signupForm.confirmPassword}
              onChange={(e) =>
                setSignupForm((prev) => ({
                  ...prev,
                  confirmPassword: e.target.value
                }))
              }
              required
            />
            <button type="submit" className="auth-submit-btn">
              Create Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
