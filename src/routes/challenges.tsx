import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";

export const Route = createFileRoute("/challenges")({ component: ChallengesPage });

type Ping = { id: number; x: number; y: number };

function ChallengesPage() {
  const [aim, setAim] = useState({ x: 50, y: 46 });
  const [pings, setPings] = useState<Ping[]>([]);
  const bearing = Math.round((Math.atan2(aim.x - 50, 50 - aim.y) * 180) / Math.PI + 360) % 360;
  const range = Math.min(99, Math.round(Math.hypot(aim.x - 50, aim.y - 50)));

  function track(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setAim({
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    });
  }

  function drop(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const ping = {
      id: Date.now(),
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    };
    setPings((list) => [...list.slice(-6), ping]);
    window.setTimeout(() => {
      setPings((list) => list.filter((item) => item.id !== ping.id));
    }, 1300);
  }

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Arena</Kicker>
        <h1>
          Challenges
        </h1>
        <p className="nx-lead">No challenges have been published. This page will carry the set when NUST and the Military College of Signals release it.</p>
        <div className="nx-panel">
          <div className="nx-scope">
            <div
              className="nx-scope-pad"
              onPointerMove={track}
              onPointerDown={drop}
              role="application"
              aria-label="Dark board radar. Drag to aim. Click to ping. No challenges are published."
            >
              <div className="nx-radar nx-radar-lg" aria-hidden="true">
                <i />
              </div>
              {pings.map((ping) => (
                <span key={ping.id} className="nx-ping" style={{ left: `${ping.x}%`, top: `${ping.y}%` }} />
              ))}
              <span className="nx-cross" style={{ left: `${aim.x}%`, top: `${aim.y}%` }} />
            </div>
            <div>
              <h2>No challenges yet</h2>
              <p className="nx-lead">The board is ready. Challenges will be listed here when the organizers publish them.</p>
              <dl className="nx-meters">
                <div>
                  <dt>Bearing</dt>
                  <dd>{String(bearing).padStart(3, "0")}</dd>
                </div>
                <div>
                  <dt>Range</dt>
                  <dd>{String(range).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>None</dd>
                </div>
              </dl>
              <div className="nx-actions">
                <Link to="/scoreboard" className="nx-btn nx-btn-gold">
                  Scoreboard
                </Link>
                <Link to="/rules" className="nx-btn nx-btn-line">
                  Rules
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}