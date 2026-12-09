"use client";

import { useState } from "react";
import { cn } from "cn";

const characters = [
  {
    id: "01",
    name: "KAIRO",
    role: "VANGUARD",
    color: "#3ce8ff",
    stats: [
      ["PWR", "86"],
      ["TEC", "74"],
      ["CHA", "68"],
    ],
    bio: "A frontline signal scout who treats every broadcast like a live wire. Kairo moves first, asks later, and trusts the static more than people.",
    quote: "The signal doesn't lie. Neither do I.",
  },
  {
    id: "02",
    name: "MIRA",
    role: "SIGNALIST",
    color: "#1e9bb0",
    stats: [
      ["PWR", "64"],
      ["TEC", "91"],
      ["CHA", "82"],
    ],
    bio: "Mira can read interference like sheet music. She keeps the city’s hidden frequencies mapped, even the ones that were never meant to be heard.",
    quote: "Every broadcast leaves a scar. I collect them.",
  },
  {
    id: "03",
    name: "JIN",
    role: "ARCHIVIST",
    color: "#4a7c85",
    stats: [
      ["PWR", "58"],
      ["TEC", "79"],
      ["CHA", "94"],
    ],
    bio: "Jin preserves corrupted transmissions and forbidden lore in a deck of patched consoles. If it is not archived, he insists, it never happened.",
    quote: "If it is not archived, it never happened.",
  },
  {
    id: "04",
    name: "NOA",
    role: "GLITCH",
    color: "#c82828",
    stats: [
      ["PWR", "77"],
      ["TEC", "83"],
      ["CHA", "59"],
    ],
    bio: "Noa exists between frames, slipping through dead channels and crashed renders. Useful in a fight, impossible to pin down afterward.",
    quote: "I am the skipped frame. Watch carefully.",
  },
] as const;

export function CharacterRoster() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = characters[activeIndex];

  return (
    <section id="characters" className="scroll-mt-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <h2 className="font-display text-sm uppercase text-cyan-bright">
          [ CHARACTER_ROSTER ]
        </h2>
        <span className="h-px flex-1 bg-slate-border/50" aria-hidden />
        <span className="font-display text-[10px] uppercase tracking-[0.2em] text-slate-border">
          03 // PARTY_SELECT
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="platinum-box p-3">
          <p className="px-2 pt-1 font-display text-[10px] uppercase tracking-[0.24em] text-cyan-core">
            [ SELECT_UNIT ]
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {characters.map((character, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={character.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group flex items-center gap-3 border-2 px-3 py-3 text-left transition-colors",
                    selected
                      ? "border-cyan-bright bg-cyan-core/15"
                      : "border-slate-border/60 bg-void/50 hover:border-cyan-core hover:bg-cyan-core/10",
                  )}
                >
                  <span
                    className={cn(
                      "pixel-blink inline-block w-4 text-center font-display text-sm text-cyan-bright",
                      selected
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100",
                    )}
                    aria-hidden
                  >
                    ▶
                  </span>
                  <span className="font-display text-xs text-cyan-core">
                    {character.id}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-body text-sm font-bold uppercase text-white">
                      {character.name}
                    </span>
                    <span className="block font-display text-[9px] uppercase tracking-[0.16em] text-slate-border">
                      {character.role}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <article className="platinum-box p-5 sm:p-6" aria-live="polite">
          <div className="flex items-center justify-between gap-4">
            <p className="border-2 border-slate-border bg-void px-2 py-1 font-display text-[10px] uppercase tracking-[0.24em] text-cyan-bright">
              [ CHARACTER_FILE ]
            </p>
            <span className="h-2 w-2 bg-stencil-red" aria-hidden />
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <div className="border-2 border-slate-border bg-void p-2">
              <div
                className="relative aspect-[4/5] overflow-hidden"
                style={{
                  background: `radial-gradient(circle at 35% 24%, ${active.color}38, transparent 46%), linear-gradient(160deg, #0e1f22 0%, #041012 78%)`,
                }}
              >
                <div className="absolute inset-0 pixel-dither opacity-70" />
                <span className="absolute left-2 top-2 font-display text-[10px] uppercase tracking-[0.18em] text-cyan-bright">
                  UNIT_{active.id}
                </span>
                <span className="absolute bottom-2 left-2 font-display text-6xl text-white/90">
                  {active.name.slice(0, 1)}
                </span>
                <span className="absolute bottom-2 right-2 h-2 w-2 bg-stencil-red" aria-hidden />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-3xl font-bold uppercase text-white">
                  {active.name}
                </h3>
                <span className="border-2 border-stencil-red bg-stencil-red/15 px-2 py-1 font-display text-[10px] text-stencil-red">
                  {active.role}
                </span>
                <span className="border-2 border-slate-border px-2 py-1 font-display text-[10px] text-cyan-bright">
                  LV 50
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {active.stats.map(([label, value]) => (
                  <div
                    key={label}
                    className="border-2 border-slate-border/70 bg-void/70 px-3 py-2"
                  >
                    <p className="font-display text-[9px] uppercase tracking-[0.18em] text-slate-border">
                      {label}
                    </p>
                    <p className="mt-1 font-display text-xl text-cyan-bright">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-sm leading-6 text-[#9db4b8]">{active.bio}</p>
            </div>
          </div>

          <div className="mt-6 border-2 border-slate-border bg-void/70 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.2em] text-cyan-core">
                  {active.name}{" // "}{active.role}
                </p>
                <p className="mt-2 font-body text-sm leading-6 text-[#dce9ea]">
                  &ldquo;{active.quote}&rdquo;
                </p>
              </div>
              <span
                className="pixel-blink font-display text-sm text-cyan-bright"
                aria-hidden
              >
                ▼
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
