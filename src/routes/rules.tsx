import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Kicker } from "@/components/shell";

const RULES = [
  ["Organizers.", "NUST MCS CTF is presented by the National University of Sciences & Technology and the Military College of Signals, a campus of NUST."],
  ["Hosting.", "SentinalsPrime hosts and powers the range."],
  ["Accounts.", "Use one callsign. Do not share a passphrase or play from another person's account."],
  ["Flags.", "Do not give, trade, post, or receive a flag once a challenge set is published."],
  ["Scope.", "Attack only published challenges. The site, the scoreboard, and other teams are out of scope."],
  ["Platform.", "Do not disrupt the site, the login, or the scoreboard."],
  ["Challenges.", "No challenge is in play until the organizers publish it."],
  ["Conduct.", "Harassment and interference with another team are grounds for removal."],
  ["Scoring.", "Only official competition activity is counted."],
  ["Decisions.", "Organizer decisions on scoring and these rules are final."],
];

export const Route = createFileRoute("/rules")({ component: RulesPage });

function RulesPage() {
  const [open, setOpen] = useState(0);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Competition</Kicker>
        <h1>Rules</h1>
        <p className="nx-lead">These rules apply for the full competition. Select a rule to read it in focus.</p>
        <ol className="nx-rules">
          {RULES.map(([title, body], index) => (
            <li key={title} className={open === index ? "is-open" : undefined}>
              <button
                type="button"
                className="nx-rule-btn"
                aria-expanded={open === index}
                onClick={() => setOpen(index)}
              >
                <strong>{title}</strong>
                <span>{body}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
