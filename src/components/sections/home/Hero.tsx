"use client";

import { FlintLogo } from "@/components/ui/FlintLogo";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Gantt } from "@/components/ui/Gantt";
import { SampleTag } from "@/components/ui/SampleTag";
import { PUMP_SCHEDULE } from "@/content/plans";

export function Hero() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden px-6 py-10 sm:px-10 lg:px-16 lg:py-[3vh]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-none items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-[4vw]">
        <div className="min-w-0">
          <motion.p
            className="mb-5 flex items-center gap-4 text-[0.7rem] uppercase lg:mb-[2.5vh] lg:text-[clamp(0.7rem,1.6vh,1.2rem)] tracking-[0.55em] font-semibold text-cyan-300"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <FlintLogo size={36} />
            FLINT by SUN-DRAM
          </motion.p>
          <motion.h1
            className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-[clamp(2.5rem,min(7.4vh,3.5vw),7rem)] lg:leading-[1.06]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Turn operational data into schedules, assignments and decisions your team can check.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-8 text-zinc-100 lg:mt-[3vh] lg:max-w-none lg:text-[clamp(1rem,min(3.1vh,1.5vw),2.25rem)] lg:leading-[1.6]"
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
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row lg:mt-[4.5vh]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button href="/sample-schedule.pdf" variant="primary" className="lg:px-[clamp(1.75rem,3.2vh,3rem)] lg:py-[clamp(0.75rem,1.9vh,1.6rem)] lg:text-[clamp(0.875rem,2vh,1.5rem)]">
              See a sample schedule
            </Button>
            <Button href="/contact" variant="secondary" className="lg:px-[clamp(1.75rem,3.2vh,3rem)] lg:py-[clamp(0.75rem,1.9vh,1.6rem)] lg:text-[clamp(0.875rem,2vh,1.5rem)]">
              Request a demo
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="min-w-0 rounded-[2rem] border border-gold bg-black p-6 sm:p-8 lg:p-[clamp(1.5rem,4.5vh,4.5rem)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-lg leading-7 text-white lg:text-[clamp(1.125rem,2.9vh,2.4rem)] lg:leading-snug">Machine schedule for six pump work orders</p>
            <SampleTag />
          </div>
          <div className="mt-5 lg:mt-[3vh]">
            <Gantt
              roomy
              lanes={PUMP_SCHEDULE.machines}
              blocks={PUMP_SCHEDULE.blocks}
              finish={PUMP_SCHEDULE.finish}
              caption="Machine schedule: six pump work orders on a lathe, a mill and a drill"
            />
          </div>
          <p className="mt-4 text-sm leading-6 text-cyan-300 lg:mt-[3vh] lg:text-[clamp(0.875rem,2.2vh,1.8rem)] lg:leading-[1.6]">
            All six orders finish at minute {PUMP_SCHEDULE.finish}. Checked: no machine runs two operations at once, and
            every order keeps its sequence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
