import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/scoreboard")({ component: ScoreboardPage });

function ScoreboardPage() {
  const teams = useCtf((s) => s.teams);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Live board</Kicker>
        <h1>Scoreboard</h1>
        <p className="nx-lead">Standings stay at zero until the organizers publish a challenge set.</p>
        <div className="nx-panel">
          <div className="nx-flat" aria-hidden="true">
            <svg viewBox="0 0 640 120" preserveAspectRatio="none">
              <polyline points="0,60 70,60 92,60 108,48 124,74 142,60 210,60 228,54 244,66 260,60 640,60" />
            </svg>
            <b />
            <i />
          </div>
          <div className="nx-table-wrap">
            <table className="nx-table">
              <thead>
                <tr>
                  <th>Place</th>
                  <th>Team</th>
                  <th>Campus</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {teams.length === 0 ? (
                  <tr>
                    <td colSpan={4}>No teams on the board. Form one from the teams route.</td>
                  </tr>
                ) : (
                  teams.map((team, i) => (
                    <tr key={team.id}>
                      <td>#{i + 1}</td>
                      <td>
                        <Link to="/teams/$id" params={{ id: team.id }}>
                          {team.name}
                        </Link>
                      </td>
                      <td>{team.campus}</td>
                      <td>0</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Shell>
  );
}
