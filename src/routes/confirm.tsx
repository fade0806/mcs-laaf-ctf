import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Kicker } from "@/components/shell";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/confirm")({ component: ConfirmPage });

export function ConfirmPage() {
  const operator = useCtf((s) => s.operator);
  const confirm = useCtf((s) => s.confirm);

  return (
    <Shell>
      <section className="nx-auth">
        <div className="nx-card">
          <Kicker>Verify</Kicker>
          <h1>Confirm</h1>
          {operator ? (
            <>
              <p className="nx-lead">
                {operator.confirmed
                  ? `${operator.handle} is confirmed on this browser.`
                  : `Confirm ${operator.handle} for NUST MCS CTF.`}
              </p>
              <button className="nx-btn nx-btn-gold" type="button" onClick={confirm} disabled={operator.confirmed}>
                {operator.confirmed ? "Confirmed" : "Confirm callsign"}
              </button>
            </>
          ) : (
            <p className="nx-lead">
              <Link to="/register">Register</Link> before confirming.
            </p>
          )}
        </div>
      </section>
    </Shell>
  );
}
