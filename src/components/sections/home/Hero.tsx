"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SampleOutput } from "@/components/ui/SampleOutput";
import { SAMPLES } from "@/content/samples";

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
        <svg viewBox="0 0 1200 800" className="h-full w-full opacity-40">
          <g stroke="rgba(255,255,255,0.14)" strokeWidth="1">
            <path d="M120 180 C300 80, 480 120, 620 260 S900 420, 1080 320" />
            <path d="M170 600 C320 470, 470 480, 610 590 S930 700, 1100 550" />
            <path d="M250 120 L380 280" />
            <path d="M760 140 L900 260" />
            <path d="M520 420 L720 520" />
          </g>
          {[...Array(18)].map((_, index) => (
            <circle key={index} cx={120 + index * 60} cy={120 + ((index * 37) % 280)} r="2.2" fill="#6ee7f9" opacity="0.75" />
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

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0">
          <motion.p
            className="mb-5 text-[0.7rem] uppercase tracking-[0.55em] text-cyan-300/80"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            FLINT by SUN-DRAM
          </motion.p>
          <motion.h1
            className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Ask a question about your data. Get a report or a plan.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-8 text-zinc-300 sm:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            FLINT by SUN-DRAM lets your team ask in plain language, see how the request was understood, and download
            the result as PDF or Excel.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button href="/sample-report.pdf" variant="primary">
              See a sample report
            </Button>
            <Button href="/contact" variant="secondary">
              Request a demo
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <SampleOutput sample={SAMPLES.onDuty} />
        </motion.div>
      </div>
    </section>
  );
}
