import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/users/")({ component: UsersPage });

function UsersPage() {
  const operator = useCtf((s) => s.operator);
  const teamId = useCtf((s) => s.teamId);
  const teams = useCtf((s) => s.teams);
  const team = teams.find((t) => t.id === teamId);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Operators</Kicker>
        <h1>Users</h1>
        <p className="nx-lead">Registered participants on this browser appear here.</p>
        {operator ? (
          <div className="nx-user-grid">
            <Link to="/users/$handle" params={{ handle: operator.handle }} className="nx-user">
              <em>{operator.confirmed ? "Confirmed" : "Unconfirmed"}</em>
              <strong>{operator.handle}</strong>
              <span>{team ? team.name : "No team"} · 0</span>
            </Link>
          </div>
        ) : (
          <div className="nx-panel">
            <div className="nx-empty">
              <div>
                <h2>No operators yet</h2>
                <p>
                  <Link to="/register">Register</Link> to appear on this list.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </Shell>
  );
}
