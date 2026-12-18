import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  function onMove(event: React.PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * 100;
    const py = ((event.clientY - box.top) / box.height) * 100;
    event.currentTarget.style.setProperty("--nust-pointer-x", `${px}%`);
    event.currentTarget.style.setProperty("--nust-pointer-y", `${py}%`);
    const visual = event.currentTarget.querySelector<HTMLElement>(".nust-hero-visual");
    if (!visual || window.matchMedia("(pointer: coarse)").matches) return;
    visual.style.setProperty("--nust-tilt-x", `${(py - 50) * -0.045}deg`);
    visual.style.setProperty("--nust-tilt-y", `${(px - 50) * 0.06}deg`);
  }

  return (
    <Shell>
      <section className="nust-hero" onPointerMove={onMove}>
        <div className="nust-hero-grid" aria-hidden="true" />
        <div className="nust-hero-scan" aria-hidden="true" />
        <div className="nust-ambient nust-ambient-red" aria-hidden="true" />
        <div className="nust-ambient nust-ambient-blue" aria-hidden="true" />
        <div className="sp-wrap nust-hero-shell">
          <div className="nust-hero-layout">
            <div className="nust-hero-copy">
              <div className="nust-status-line">
                <span className="nust-status-dot" />
                <span>NUST MCS CYBER OPERATIONS</span>
                <span className="nust-status-divider">//</span>
                <span className="nust-status-year">LIVE</span>
              </div>
              <div className="nust-event-kicker">THE NEXT GENERATION OF CYBER OPERATORS</div>
              <h1 className="nust-event-title">
                <span className="nust-title-nust">NUST</span>
                <span className="nust-title-ctf">MCS</span>
                <span className="nust-title-year">CTF</span>
              </h1>
              <p className="nust-event-tagline">THINK. EXPLOIT. DEFEND. CAPTURE.</p>
              <p className="nust-event-description">
                Step into a competitive cybersecurity arena where technical knowledge meets practical challenges. Explore vulnerabilities, solve complex problems, and sharpen your skills through hands-on CTF challenges.
              </p>
              <p className="nust-event-description nust-event-last">
                Presented by NUST MCS. Hosted and powered by SentinalsPrime.
              </p>
              <div className="nust-hero-actions">
                <Link to="/challenges" className="nust-action nust-action-primary">
                  <svg className="nust-action-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M12 2.4v3.1M12 18.5v3.1M2.4 12h3.1M18.5 12h3.1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  </svg>
                  <span>Enter the Arena</span>
                </Link>
                <Link to="/scoreboard" className="nust-action nust-action-secondary">
                  <svg className="nust-action-icon" viewBox="0 0 512 512" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M64 64c0-17.7-14.3-32-32-32S0 46.3 0 64V448c0 17.7 14.3 32 32 32H480c17.7 0 32-14.3 32-32s-14.3-32-32-32H64V64zm406.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L320 210.7l-57.4-57.4c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L240 221.3l57.4 57.4c12.5 12.5 32.8 12.5 45.3 0l128-128z"
                    />
                  </svg>
                  <span>View Scoreboard</span>
                </Link>
              </div>
              <div className="nust-hero-footnote">
                <span className="nust-footline" />
                <span>ANALYZE</span>
                <b>·</b>
                <span>EXPLOIT</span>
                <b>·</b>
                <span>DEFEND</span>
                <b>·</b>
                <span>CAPTURE</span>
              </div>
            </div>
            <div className="nust-hero-visual" aria-label="NUST and MCS">
              <div className="nust-visual-orbit nust-orbit-one" aria-hidden="true" />
              <div className="nust-visual-orbit nust-orbit-two" aria-hidden="true" />
              <div className="nust-visual-crosshair nust-crosshair-one" aria-hidden="true" />
              <div className="nust-visual-label nust-label-top">
                <span className="nust-label-led" />
                Presented by // NUST MCS
              </div>
              <div className="nust-emblem-frame nust-partner-frame">
                <div className="nust-emblem-inner nust-partner-inner">
                  <div className="nust-partner-lockup">
                    <div className="nust-partner-unit nust-partner-sentinel">
                      <div className="nust-partner-seal">
                        <img src="/nust-hd.png?v=sharp" alt="NUST" width="512" height="512" decoding="async" fetchPriority="high" />
                      </div>
                      <span>NUST</span>
                    </div>
                    <div className="nust-partner-unit nust-partner-iss">
                      <div className="nust-partner-seal">
                        <img src="/mcs-hd.png?v=sharp" alt="MCS" width="512" height="512" decoding="async" fetchPriority="high" />
                      </div>
                      <span>MCS</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="nust-visual-label nust-label-bottom">
                Signal locked <span>●</span> NUST MCS
              </div>
            </div>
          </div>
        </div>
        <div className="nust-hero-edge" aria-hidden="true" />
      </section>
    </Shell>
  );
}
