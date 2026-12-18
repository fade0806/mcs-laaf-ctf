import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/teams/join")({ component: JoinTeamPage });

function JoinTeamPage() {
  const teams = useCtf((s) => s.teams);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Join</Kicker>
        <h1>Join a team</h1>
        <form
          className="nx-card"
          onSubmit={(e) => {
            e.preventDefault();
            const found = teams.find((team) => team.name.toLowerCase() === name.trim().toLowerCase());
            if (!found) {
              setError("No team uses that name.");
              return;
            }
            void navigate({ to: "/teams/$id", params: { id: found.id } });
          }}
        >
          <label className="nx-field">
            <span>Team name</span>
            <input className="nx-input" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          {error ? <p className="nx-note bad">{error}</p> : null}
          <button className="nx-btn nx-btn-gold" type="submit">
            Join team
          </button>
        </form>
        <p className="nx-lead">
          Need a new side? <Link to="/teams/new">Create a team</Link>.
        </p>
      </section>
    </Shell>
  );
}
