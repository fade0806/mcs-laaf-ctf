import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Campus } from "./data";

export type Operator = {
  handle: string;
  email: string;
  passphrase: string;
  joinedAt: number;
  confirmed: boolean;
};

export type Team = {
  id: string;
  name: string;
  campus: Campus;
  captain: string;
  createdAt: number;
};

type Flash = { tone: "ok" | "bad"; text: string } | null;

type CtfState = {
  operator: Operator | null;
  authed: boolean;
  teams: Team[];
  teamId: string | null;
  read: string[];
  flash: Flash;
  enlist: (handle: string, email: string, passphrase: string) => string | null;
  login: (handle: string, passphrase: string) => string | null;
  logout: () => void;
  confirm: () => void;
  resetPass: (current: string, next: string) => string | null;
  createTeam: (name: string, campus: Campus) => string | null;
  markRead: (id: string) => void;
  clearFlash: () => void;
  wipe: () => void;
  updateEmail: (email: string) => void;
};

const HANDLE = /^[a-z0-9_-]{3,16}$/;

function slug(name: string) {
  const id = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);
  return id || "team";
}

export const useCtf = create<CtfState>()(
  persist(
    (set, get) => ({
      operator: null,
      authed: false,
      teams: [],
      teamId: null,
      read: [],
      flash: null,
      enlist: (handle, email, passphrase) => {
        const clean = handle.trim().toLowerCase();
        if (!HANDLE.test(clean)) return "Callsign must be 3–16 letters, numbers, _ or -.";
        if (!email.includes("@") || email.length > 80) return "That email will not pass the gate.";
        if (passphrase.trim().length < 4) return "Passphrase needs at least 4 characters.";
        set({
          operator: {
            handle: clean,
            email: email.trim(),
            passphrase: passphrase.trim(),
            joinedAt: Date.now(),
            confirmed: false,
          },
          authed: true,
          teamId: null,
          flash: { tone: "ok", text: `Welcome, ${clean}.` },
        });
        return null;
      },
      login: (handle, passphrase) => {
        const op = get().operator;
        if (!op) return "No account on this browser. Register first.";
        const key = handle.trim().toLowerCase();
        const matches = op.handle === key || op.email.trim().toLowerCase() === key;
        if (!matches || op.passphrase !== passphrase) {
          return "User name, email, or passphrase rejected.";
        }
        set({ authed: true, flash: { tone: "ok", text: `Welcome back, ${op.handle}.` } });
        return null;
      },
      logout: () => set({ authed: false }),
      confirm: () => {
        const op = get().operator;
        if (!op) return;
        set({ operator: { ...op, confirmed: true }, flash: { tone: "ok", text: "Callsign confirmed." } });
      },
      resetPass: (current, next) => {
        const op = get().operator;
        if (!op) return "No callsign on this browser.";
        if (op.passphrase !== current) return "Current passphrase rejected.";
        if (next.trim().length < 4) return "New passphrase needs at least 4 characters.";
        set({
          operator: { ...op, passphrase: next.trim() },
          flash: { tone: "ok", text: "Passphrase updated." },
        });
        return null;
      },
      createTeam: (name, campus) => {
        const state = get();
        if (!state.authed || !state.operator) return "Register before you create a team.";
        if (state.teamId) return "This callsign is already on a team.";
        const clean = name.trim();
        if (clean.length < 3 || clean.length > 32) return "Team name must be 3–32 characters.";
        const id = slug(clean);
        if (state.teams.some((t) => t.id === id)) return "That team name is already on the board.";
        const team: Team = {
          id,
          name: clean,
          campus,
          captain: state.operator.handle,
          createdAt: Date.now(),
        };
        set({
          teams: [...state.teams, team],
          teamId: id,
          flash: { tone: "ok", text: `${clean} has been created.` },
        });
        return null;
      },
      markRead: (id) => set({ read: get().read.includes(id) ? get().read : [...get().read, id] }),
      clearFlash: () => set({ flash: null }),
      wipe: () => set({ operator: null, authed: false, teams: [], teamId: null, read: [], flash: null }),
      updateEmail: (email) => {
        const op = get().operator;
        if (!op || !email.includes("@")) return;
        set({ operator: { ...op, email: email.trim() } });
      },
    }),
    { name: "nust-mcs-ctf" },
  ),
);
