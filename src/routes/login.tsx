import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const login = useCtf((s) => s.login);
  const navigate = useNavigate();
  const [handle, setHandle] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <Shell>
      <section className="nx-auth">
        <div className="nx-card">
          <Kicker>Access</Kicker>
          <h1>Login</h1>
          <p className="nx-lead">Sign in with your user name or email.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const message = login(handle, pass);
              if (message) {
                setError(message);
                return;
              }
              void navigate({ to: "/" });
            }}
          >
            <label className="nx-field">
              <span>User Name or Email</span>
              <input className="nx-input" value={handle} onChange={(e) => setHandle(e.target.value)} autoComplete="username" />
            </label>
            <label className="nx-field">
              <span>Passphrase</span>
              <input className="nx-input" type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" />
            </label>
            {error ? <p className="nx-note bad">{error}</p> : null}
            <button className="nx-btn nx-btn-gold" type="submit">
              Login
            </button>
          </form>
        </div>
      </section>
    </Shell>
  );
}
