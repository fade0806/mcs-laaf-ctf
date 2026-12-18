import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Shell, Kicker } from "@/components/shell";
import { NOTES } from "@/lib/ctf/data";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/notifications")({ component: NotesPage });

function NotesPage() {
  const read = useCtf((s) => s.read);
  const markRead = useCtf((s) => s.markRead);

  useEffect(() => {
    for (const note of NOTES) markRead(note.id);
  }, [markRead]);

  return (
    <Shell>
      <section className="nx-page">
        <Kicker>Notices</Kicker>
        <h1>Alerts</h1>
        <p className="nx-lead">Official notices for NUST MCS CTF. No challenge has been announced.</p>
        <div className="nx-notes">
          {NOTES.map((n) => (
            <article key={n.id} className={read.includes(n.id) ? "nx-note-card" : "nx-note-card is-new"}>
              <small>{n.at}</small>
              <h2>{n.title}</h2>
              <p>{n.body}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
