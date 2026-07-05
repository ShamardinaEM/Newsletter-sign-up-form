import { useState } from "react";
import "./App.css";
import iconSuccess from "./assets/icon-success.svg";

function App() {
  const [isActive, setIsActive] = useState(true);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      setError("This field is required");
      return;
    } else if (!validateEmail(email)) {
      setError("Valid email required");
      return;
    } else {
      setEmail("");
      setIsActive(false);
      return;
    }
  };

  return (
    <>
      <div className={`wrapper ${isActive ? "form-active" : "success-active"}`}>
        <div className={`signUp-form ${isActive ? "active" : ""}`}>
          <div className="text-block">
            <h1>Stay updated!</h1>
            <p>Join 60,000+ product managers receiving monthly updates on:</p>
            <ul>
              <li>Product discovery and building what matters</li>
              <li>Measuring to ensure updates are a success</li>
              <li>And much more!</li>
            </ul>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="email-input">
                <div className="label-text">
                  <span>Email address</span>
                  <span>{error}</span>
                </div>
                <input
                  value={email}
                  type="text"
                  name="email"
                  id="email"
                  placeholder="email@company.com"
                  maxLength={32}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />
              </label>
              <button className="submit-btn" type="submit">
                Subscribe to monthly newsletter
              </button>
            </form>
          </div>
          <div className="image-block"></div>
        </div>
        <div className={`success-message ${isActive ? "" : "active"}`}>
          <img src={iconSuccess} alt="iconSuccess" className="sucess-icon" />
          <h1>Thanks for subscribing!</h1>
          <p>
            A confirmation email has been sent to{" "}
            <span>ash@loremcompany.com</span>. Please open it and click the
            button inside to confirm your subscription.
          </p>
          <button className="dismiss-btn" onClick={() => setIsActive(true)}>
            Dismiss message
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
