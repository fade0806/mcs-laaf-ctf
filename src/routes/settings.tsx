import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

function SettingsPage() {
  const authed = useCtf((s) => s.authed);
  const operator = useCtf((s) => s.operator);
  const updateEmail = useCtf((s) => s.updateEmail);
  const wipe = useCtf((s) => s.wipe);
  const navigate = useNavigate();
  const [email, setEmail] = useState(operator?.email ?? "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!authed) void navigate({ to: "/login" });
  }, [authed, navigate]);

  if (!authed || !operator) return <Shell><section className="nx-page" /></Shell>;

  return (
    <Shell>
      <section className="nx-page" style={{ maxWidth: 640 }}>
        <Kicker>Terminal</Kicker>
        <h1>Settings</h1>
        <p className="nx-lead">Your callsign stays on this browser. Email can be updated below.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateEmail(email);
            setSaved(true);
          }}
        >
          <label className="nx-field">
            <span>Email</span>
            <input className="nx-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <button className="nx-btn nx-btn-gold" type="submit">
            Save
          </button>
          {saved ? <p className="nx-note ok">Saved on this browser.</p> : null}
        </form>
        <div className="nx-card" style={{ marginTop: 18 }}>
          <h1 style={{ fontSize: 28 }}>Clear browser</h1>
          <p className="nx-lead">Removes the callsign and any team stored in this browser.</p>
          <button
            type="button"
            className="nx-btn nx-btn-line"
            onClick={() => {
              wipe();
              void navigate({ to: "/" });
            }}
          >
            Clear this browser
          </button>
        </div>
      </section>
    </Shell>
  );
}
