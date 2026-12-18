import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useCtf } from "@/lib/ctf/store";

const NAV = [
  { to: "/users", label: "Users" },
  { to: "/teams", label: "Teams" },
  { to: "/scoreboard", label: "Scoreboard" },
  { to: "/challenges", label: "Challenges" },
] as const;

function isOn(path: string, to: string) {
  if (to === "/") return path === "/";
  return path === to || path.startsWith(`${to}/`);
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const authed = useCtf((s) => s.authed);
  const operator = useCtf((s) => s.operator);
  const flash = useCtf((s) => s.flash);
  const clearFlash = useCtf((s) => s.clearFlash);
  const [open, setOpen] = useState(false);
  const pop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(clearFlash, 2600);
    return () => window.clearTimeout(t);
  }, [flash, clearFlash]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!pop.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div className="nx-body">
      <header className="sentinel-nav">
        <div className="sentinel-nav-frame">
          <div className="sentinel-nav-inner">
            <Link to="/" className="sentinel-brand">
              <img className="sentinel-brand-mark sentinel-brand-mark-sp" src="/sentinalsprime-logo.png?v=clear" alt="SentinalsPrime" />
              <span className="sentinel-brand-copy">
                <strong>
                  NUST MCS <em>CTF</em>
                </strong>
                <small>Hosted by SentinalsPrime</small>
              </span>
            </Link>
            <nav className="sentinel-nav-links" aria-label="Primary">
              {NAV.map((item) => (
                <Link key={item.to} to={item.to} className={isOn(path, item.to) ? "nav-link is-on" : "nav-link"} aria-current={isOn(path, item.to) ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="sentinel-nav-auth">
              {authed && operator ? (
                <>
                  <Link to="/notifications" className={isOn(path, "/notifications") ? "nav-link is-on" : "nav-link"}>
                    Notifications
                  </Link>
                  <Link to="/team" className={isOn(path, "/team") ? "nav-link is-on" : "nav-link"}>
                    Team
                  </Link>
                  <Link to="/user" className={isOn(path, "/user") ? "nav-link is-on" : "nav-link"}>
                    Profile
                  </Link>
                  <div className="relative" ref={pop}>
                    <button type="button" className="nav-link sentinel-user" aria-label="Account" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                        <path d="M5.2 19.2c1.3-3 3.7-4.4 6.8-4.4s5.5 1.4 6.8 4.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                    </button>
                    {open ? (
                      <div className="sentinel-pop" role="menu">
                        <Link to="/settings">Settings</Link>
                        <Link to="/logout">Logout</Link>
                      </div>
                    ) : null}
                  </div>
                </>
              ) : (
                <>
                  <Link to="/register" className="nav-link is-register">
                    Register
                  </Link>
                  <Link to="/login" className="nav-link">
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      <main className="nx-main">{children}</main>
      <footer className="sentinel-footer">
        <p className="sentinel-footer-powered">Powered by SentinalsPrime</p>
        <p className="sentinel-footer-legal">NUST MCS Information Security © 2027</p>
      </footer>
      {flash ? (
        <div className="nx-snack" role="status">
          {flash.text}
        </div>
      ) : null}
    </div>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="nx-kicker">{children}</p>;
}
