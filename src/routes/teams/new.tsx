import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";
import type { Campus } from "@/lib/ctf/data";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/teams/new")({ component: NewTeamPage });

function NewTeamPage() {
  const authed = useCtf((s) => s.authed);
  const teamId = useCtf((s) => s.teamId);
  const createTeam = useCtf((s) => s.createTeam);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [campus, setCampus] = useState<Campus>("MCS");
  const [error, setError] = useState<string | null>(null);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Form</Kicker>
        <h1>New team</h1>
        {!authed ? (
          <p className="nx-lead">
            <Link to="/register">Register</Link> before you create a team.
          </p>
        ) : teamId ? (
          <p className="nx-lead">
            You already have a team. <Link to="/team">Open it</Link>.
          </p>
        ) : (
          <form
            className="nx-card"
            onSubmit={(e) => {
              e.preventDefault();
              const message = createTeam(name, campus);
              if (message) {
                setError(message);
                return;
              }
              void navigate({ to: "/team" });
            }}
          >
            <label className="nx-field">
              <span>Name</span>
              <input className="nx-input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="nx-field">
              <span>Campus</span>
              <select value={campus} onChange={(e) => setCampus(e.target.value as Campus)}>
                <option value="MCS">Military College of Signals</option>
                <option value="NUST">NUST</option>
              </select>
            </label>
            {error ? <p className="nx-note bad">{error}</p> : null}
            <button className="nx-btn nx-btn-gold" type="submit">
              Create team
            </button>
          </form>
        )}
      </section>
    </Shell>
  );
}
