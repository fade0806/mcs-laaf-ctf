import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/reset_password")({ component: ResetPage });

export function ResetPage() {
  const resetPass = useCtf((s) => s.resetPass);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  return (
    <Shell>
      <section className="nx-auth">
        <div className="nx-card">
          <Kicker>Recovery</Kicker>
          <h1>Reset</h1>
          <p className="nx-lead">Choose a new passphrase for the callsign on this browser.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const message = resetPass(current, next);
              if (message) {
                setDone(false);
                setError(message);
                return;
              }
              setError(null);
              setDone(true);
              setCurrent("");
              setNext("");
            }}
          >
            <label className="nx-field">
              <span>Current</span>
              <input className="nx-input" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} />
            </label>
            <label className="nx-field">
              <span>New</span>
              <input className="nx-input" type="password" value={next} onChange={(e) => setNext(e.target.value)} />
            </label>
            {error ? <p className="nx-note bad">{error}</p> : null}
            {done ? <p className="nx-note ok">Passphrase updated.</p> : null}
            <button className="nx-btn nx-btn-gold" type="submit">
              Update
            </button>
          </form>
        </div>
      </section>
    </Shell>
  );
}
