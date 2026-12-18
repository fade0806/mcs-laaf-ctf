import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/user")({ component: UserPage });

function UserPage() {
  const authed = useCtf((s) => s.authed);
  const operator = useCtf((s) => s.operator);
  const team = useCtf((s) => s.teams.find((t) => t.id === s.teamId));
  const navigate = useNavigate();

  useEffect(() => {
    if (!authed) void navigate({ to: "/login" });
  }, [authed, navigate]);

  if (!authed || !operator) return <Shell><section className="nx-page" /></Shell>;

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Account</Kicker>
        <h1>{operator.handle}</h1>
        <p className="nx-lead">
          {operator.email} · {operator.confirmed ? "confirmed" : "not confirmed"} · score 0
        </p>
        <div className="nx-split">
          <Link to="/team" className="nx-btn nx-btn-line">
            {team ? team.name : "Team"}
          </Link>
          <Link to="/settings" className="nx-btn nx-btn-line">
            Settings
          </Link>
          {!operator.confirmed ? (
            <Link to="/confirm" className="nx-btn nx-btn-line">
              Confirm
            </Link>
          ) : null}
        </div>
      </section>
    </Shell>
  );
}
