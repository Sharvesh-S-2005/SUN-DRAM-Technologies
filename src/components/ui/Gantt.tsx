"use client";

import { useState } from "react";
import type { Block } from "@/content/plans";

type GanttProps = {
  /** One row per lane, top to bottom (machines, environments, or work orders). */
  lanes: string[];
  blocks: Block[];
  /** The minute everything is finished: the right edge of the chart. */
  finish: number;
  /** Which field of a block names its row. Use "job" for a by-work-order view. */
  laneKey?: "lane" | "job";
  /** Offer a button per job so a visitor can follow one job from first operation to last. */
  followable?: string[];
  followLabel?: string;
  /** On the home page's first screen: rows and text grow with the height of the window. */
  roomy?: boolean;
  caption: string;
};

/** A schedule drawn as lanes of blocks. Every block carries its text, so nothing depends on colour alone. */
export function Gantt({ lanes, blocks, finish, laneKey = "lane", followable, followLabel = "Follow", roomy = false, caption }: GanttProps) {
  const [followed, setFollowed] = useState<string | null>(followable?.[0] ?? null);
  const ticks = Array.from({ length: Math.floor(finish / 50) + 1 }, (_, index) => index * 50);

  return (
    <figure>
      {followable && (
        <div role="group" aria-label={followLabel} className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-zinc-500">{followLabel}</span>
          {followable.map((job) => (
            <button
              key={job}
              type="button"
              aria-pressed={followed === job}
              onClick={() => setFollowed(job)}
              className={`rounded-full border px-3 py-1 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                followed === job ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100" : "border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {job}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-x-auto">
        <div className="min-w-[30rem]">
          {lanes.map((lane) => (
            <div key={lane} className={`flex items-center gap-3 border-t border-white/10 py-2 ${roomy ? "lg:py-[1.2vh]" : ""}`}>
              <div className={`w-24 shrink-0 text-sm text-zinc-300 ${roomy ? "lg:text-[clamp(0.875rem,2vh,1.6rem)]" : ""}`}>{lane}</div>
              <div className={`relative h-11 flex-1 ${roomy ? "lg:h-[clamp(2.75rem,12vh,10rem)]" : ""}`}>
                {blocks
                  .filter((block) => block[laneKey] === lane)
                  .map((block) => {
                    const active = followed !== null && block.job === followed;
                    const text = laneKey === "lane" ? block.job : block.lane;
                    return (
                      <div
                        key={`${block.job}-${block.start}`}
                        title={`${block.job}, ${block.label} on ${block.lane}: minute ${block.start} to ${block.end}`}
                        className={`absolute top-0 flex h-full items-center overflow-hidden rounded-md border px-1.5 text-xs leading-tight ${roomy ? "lg:text-[clamp(0.75rem,1.8vh,1.4rem)]" : ""} ${
                          active ? "border-cyan-200 bg-cyan-400/40 text-white" : "border-cyan-400/35 bg-cyan-400/10 text-zinc-100"
                        }`}
                        style={{ left: `${(block.start / finish) * 100}%`, width: `${((block.end - block.start) / finish) * 100}%` }}
                      >
                        <span className="truncate">{text}</span>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
          <div className="flex gap-3 border-t border-white/10 pt-1">
            <div className="w-24 shrink-0 text-xs text-zinc-500">minute</div>
            <div className="relative h-5 flex-1">
              {ticks.map((tick) => (
                <span key={tick} className="absolute text-xs text-zinc-500" style={{ left: `${(tick / finish) * 100}%` }}>
                  {tick}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
