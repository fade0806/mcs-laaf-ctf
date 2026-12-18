import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/register")({ component: RegisterPage });

function RegisterPage() {
  const enlist = useCtf((s) => s.enlist);
  const navigate = useNavigate();
  const [handle, setHandle] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <Shell>
      <section className="nx-auth">
        <div className="nx-card">
          <Kicker>Join</Kicker>
          <h1>Register</h1>
          <p className="nx-lead">Create a callsign for NUST MCS CTF. SentinalsPrime hosts this range.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const message = enlist(handle, email, pass);
              if (message) {
                setError(message);
                return;
              }
              void navigate({ to: "/confirm" });
            }}
          >
            <label className="nx-field">
              <span>Callsign</span>
              <input className="nx-input" value={handle} onChange={(e) => setHandle(e.target.value)} autoComplete="username" />
            </label>
            <label className="nx-field">
              <span>Email</span>
              <input className="nx-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </label>
            <label className="nx-field">
              <span>Passphrase</span>
              <input className="nx-input" type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="new-password" />
            </label>
            {error ? <p className="nx-note bad">{error}</p> : null}
            <button className="nx-btn nx-btn-gold" type="submit">
              Request access
            </button>
          </form>
          <div className="nx-auth-links">
            Already enlisted? <Link to="/login">Login</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
