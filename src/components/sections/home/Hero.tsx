"use client";

import { FlintLogo } from "@/components/ui/FlintLogo";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Gantt } from "@/components/ui/Gantt";
import { SampleTag } from "@/components/ui/SampleTag";
import { PUMP_SCHEDULE } from "@/content/plans";

export function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <section
      className="relative flex min-h-[92vh] items-center overflow-hidden px-6 py-20 sm:px-10 lg:px-16"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ x: pointer.x * 24, y: pointer.y * 24, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.4 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1200 800" className="h-full w-full opacity-60">
          <g stroke="rgba(34,211,238,0.28)" strokeWidth="1" fill="none">
            <path d="M120 180 C300 80, 480 120, 620 260 S900 420, 1080 320" />
            <path d="M170 600 C320 470, 470 480, 610 590 S930 700, 1100 550" stroke="rgba(167,139,250,0.34)" />
            <path d="M250 120 L380 280" />
            <path d="M760 140 L900 260" />
            <path d="M520 420 L720 520" />
          </g>
          {[...Array(18)].map((_, index) => (
            <circle key={index} cx={120 + index * 60} cy={120 + ((index * 37) % 280)} r="3" fill={index % 3 === 1 ? "#a78bfa" : "#22d3ee"} opacity="0.95" />
          ))}
        </svg>
      </motion.div>

      <div className="absolute inset-0" aria-hidden="true">
        {[...Array(18)].map((_, index) => (
          <motion.div
            key={index}
            className="absolute h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_20px_rgba(110,231,249,0.8)]"
            style={{ left: `${8 + index * 5}%`, top: `${16 + ((index * 7) % 70)}%` }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.4, 0.8] }}
            transition={{ duration: 2.6 + (index % 5) * 0.4, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <motion.p
            className="mb-5 flex items-center gap-4 text-[0.7rem] uppercase tracking-[0.55em] font-semibold text-cyan-300"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <FlintLogo size={36} />
            FLINT by SUN-DRAM
          </motion.p>
          <motion.h1
            className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl"
            initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Turn operational data into schedules, assignments and decisions your team can check.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-8 text-zinc-100"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            FLINT is SUN-DRAM&apos;s reporting and planning software, powered by{" "}
            <Link
              href="/flint/ai-db"
              className="rounded text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            >
              FLINT AI DB
            </Link>
            , our data layer built on PostgreSQL. Describe the work in plain language. FLINT uses your records to
            calculate a result, shows how it understood the instruction and delivers a report your team can use.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button href="/sample-schedule.pdf" variant="primary">
              See a sample schedule
            </Button>
            <Button href="/contact" variant="secondary">
              Request a demo
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="min-w-0 rounded-[2rem] border-2 border-gold bg-cyan-950/30 p-6 backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-lg leading-7 text-white">Machine schedule for six pump work orders</p>
            <SampleTag />
          </div>
          <div className="mt-5">
            <Gantt
              lanes={PUMP_SCHEDULE.machines}
              blocks={PUMP_SCHEDULE.blocks}
              finish={PUMP_SCHEDULE.finish}
              caption="Machine schedule: six pump work orders on a lathe, a mill and a drill"
            />
          </div>
          <p className="mt-4 text-sm leading-6 text-cyan-300">
            All six orders finish at minute {PUMP_SCHEDULE.finish}. Checked: no machine runs two operations at once, and
            every order keeps its sequence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
