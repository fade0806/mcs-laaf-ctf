import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/team")({ component: PrivateTeamPage });

function PrivateTeamPage() {
  const authed = useCtf((s) => s.authed);
  const team = useCtf((s) => s.teams.find((t) => t.id === s.teamId));
  const navigate = useNavigate();

  useEffect(() => {
    if (!authed) void navigate({ to: "/login" });
  }, [authed, navigate]);

  if (!authed) return <Shell><section className="nx-page" /></Shell>;

  if (!team) {
    return (
      <Shell>
        <section className="nx-page">
          <Kicker>Team</Kicker>
          <h1>No team yet</h1>
          <p className="nx-lead">You are not on a team.</p>
          <Link to="/teams" className="nx-btn nx-btn-gold">
            Teams
          </Link>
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
