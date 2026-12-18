import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/users/$handle")({ component: UserPage });

function UserPage() {
  const { handle } = Route.useParams();
  const operator = useCtf((s) => s.operator);
  const team = useCtf((s) => s.teams.find((t) => t.captain === handle));
  const known = operator?.handle === handle;

  if (!known) {
    return (
      <Shell>
        <section className="nx-page">
          <Kicker>Missing</Kicker>
          <h1>No such user</h1>
          <p className="nx-lead">
            <Link to="/users">Back to users</Link>
          </p>
        </section>
      </Shell>
    );
  }

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>{operator?.confirmed ? "Confirmed" : "Pending confirm"}</Kicker>
        <h1>{handle}</h1>
        <p className="nx-lead">
          {team ? (
            <>
              Team <Link to="/teams/$id" params={{ id: team.id }}>{team.name}</Link>
            </>
          ) : (
            "No team yet."
          )}{" "}
          Score 0. No challenges have been published.
        </p>
      </section>
    </Shell>
  );
}
