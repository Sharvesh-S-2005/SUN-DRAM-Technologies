"use client";

import Link from "next/link";
import { useState } from "react";
import { SampleOutput } from "@/components/ui/SampleOutput";
import { demoHref, type Sample } from "@/content/samples";

type ExamplePickerProps = {
  samples: Sample[];
  /** What each button says. Defaults to the sample's sector. */
  labels?: string[];
  showNeeds?: boolean;
  /** Offer a link that carries the chosen question into the demo request form. */
  askAboutThis?: boolean;
  groupLabel: string;
};

/** Choose an example; the question and its output change together. */
export function ExamplePicker({ samples, labels, showNeeds = false, askAboutThis = false, groupLabel }: ExamplePickerProps) {
  const [selected, setSelected] = useState(0);
  const sample = samples[selected];

  return (
    <div>
      <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">
        {samples.map((item, index) => {
          const active = index === selected;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(index)}
              className={`rounded-full border px-5 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                active ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100" : "border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {labels?.[index] ?? item.sector}
            </button>
          );
        })}
      </div>

      <SampleOutput sample={sample} showNeeds={showNeeds} className="mt-6" />

      {askAboutThis && (
        <p className="mt-4 text-sm text-zinc-400">
          Is this close to what your team needs?{" "}
          <Link
            href={demoHref(sample.question)}
            className="rounded text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
          >
            Request a demo of this example
          </Link>
        </p>
      )}
    </div>
  );
}
