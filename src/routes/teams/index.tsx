import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/teams/")({ component: TeamsPage });

function TeamsPage() {
  const teams = useCtf((s) => s.teams);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Roster</Kicker>
        <h1>Teams</h1>
        <p className="nx-lead">Create a team for NUST or the Military College of Signals. Scores remain at zero until challenges are published.</p>
        <div className="nx-user-grid">
          {teams.map((team) => (
            <Link key={team.id} to="/teams/$id" params={{ id: team.id }} className="nx-user">
              <em>{team.campus}</em>
              <strong>{team.name}</strong>
              <span>0 pts · {team.captain}</span>
            </Link>
          ))}
        </div>
        <p className="nx-lead">
          <Link to="/teams/new">Create a team</Link>
          {" · "}
          <Link to="/teams/join">Join a team</Link>
        </p>
      </section>
    </Shell>
  );
}
