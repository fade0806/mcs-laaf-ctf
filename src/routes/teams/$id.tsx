import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/teams/$id")({ component: TeamPage });

function TeamPage() {
  const { id } = Route.useParams();
  const team = useCtf((s) => s.teams.find((t) => t.id === id));

  if (!team) {
    return (
      <Shell>
        <section className="nx-page">
          <Kicker>Missing</Kicker>
          <h1>No such team</h1>
          <p className="nx-lead">
            <Link to="/teams">Back to teams</Link>
          </p>
        </section>
      </Shell>
    );
  }

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>{team.campus === "MCS" ? "Military College of Signals" : "NUST"}</Kicker>
        <h1>{team.name}</h1>
        <p className="nx-lead">Captain {team.captain}. The score is zero because no challenges have been published.</p>
        <div className="nx-panel">
          <div className="nx-table-wrap">
            <table className="nx-table">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Role</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Link to="/users/$handle" params={{ handle: team.captain }}>
                      {team.captain}
                    </Link>
                  </td>
                  <td>Captain</td>
                  <td>0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Shell>
  );
}
