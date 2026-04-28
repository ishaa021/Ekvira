import { Mail, Send } from "lucide-react";
import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.includes("@")) {
      setStatus("Please enter a valid email address.");
      return;
    }

    setStatus("Thanks. Travel deal alerts are enabled for this email.");
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div>
        <p className="eyebrow">Travel deal alerts</p>
        <h2>Get new package offers in your inbox.</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          <span>Email address</span>
          <div>
            <Mail size={18} />
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </label>
        <button type="submit" aria-label="Subscribe to newsletter">
          <Send size={18} />
        </button>
        {status && <p>{status}</p>}
      </form>
    </section>
  );
}
