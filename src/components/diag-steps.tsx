"use client"

import { useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react"
import { ButtonLink } from "@/components/kit/button-link"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { steps } from "@/lib/diagnostic"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Quatro etapas numa régua: a rolagem estica o fio vermelho da primeira à
 * última, e cada nó acende quando o fio chega nele. No desktop a régua é
 * horizontal; no celular, vertical (o mesmo fio, de cima para baixo).
 */
export function DiagSteps() {
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 0.8", "end 0.55"],
  })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const [lit, setLit] = useState(0)
  useMotionValueEvent(fill, "change", (v) => {
    // O nó k (0..3) fica em k/3 do fio
    const n = Math.min(steps.length, Math.floor(v * (steps.length - 1) + 1.02))
    setLit((cur) => (cur === n ? cur : n))
  })

  return (
    <section
      id="como-funciona"
      aria-label="Como funciona"
      className="border-border relative border-t py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <SectionLabel label="Como funciona" />
            <SplitLines
              as="h2"
              lines={["Da conversa", <span key="b" className="text-muted-foreground">ao plano<span className="text-red-light">.</span></span>]}
              className="text-display text-h2 mt-8 lg:mt-10"
            />
          </div>
          <p className="text-muted-foreground pb-h2-base max-w-[34ch] text-base leading-relaxed text-pretty sm:text-lg lg:col-span-5 lg:self-end">
            Quatro etapas, e você fala direto comigo em todas.
          </p>
        </div>

        <ol
          ref={track}
          className="relative mt-16 grid gap-y-12 pl-10 lg:mt-24 lg:grid-cols-4 lg:gap-x-10 lg:pt-14 lg:pl-0"
        >
          {/* Trilho e fio: vertical no celular, horizontal no desktop */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10 lg:top-[7px] lg:right-[calc(25%-1.875rem-7px)] lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="bg-red-light absolute top-2 bottom-2 left-[7px] w-px origin-top shadow-[0_0_10px_rgb(255_52_59/0.7)] lg:hidden"
          />
          <motion.span
            aria-hidden
            style={{ scaleX: fill }}
            className="bg-red-light absolute top-[7px] right-[calc(25%-1.875rem-7px)] left-0 hidden h-px origin-left shadow-[0_0_10px_rgb(255_52_59/0.7)] lg:block"
          />

          {steps.map((s, i) => {
            const on = i < lit
            return (
              <li key={s.label} className="relative">
                {/* Nó: no celular à esquerda do texto; no desktop em cima */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1 -left-10 flex size-[15px] items-center justify-center rounded-full border transition-[border-color,background-color,box-shadow] duration-500 lg:-top-14 lg:left-0",
                    on
                      ? "border-red-light bg-background shadow-[0_0_0_5px_rgb(255_52_59/0.12)]"
                      : "bg-background border-white/20",
                  )}
                >
                  <span
                    className={cn(
                      "bg-red-light size-[7px] rounded-full transition-[scale,opacity] duration-500 ease-out-expo",
                      on ? "scale-100 opacity-100" : "scale-0 opacity-0",
                    )}
                  />
                </span>
                <p
                  className={cn(
                    "text-label tabular-nums transition-colors duration-500",
                    on ? "text-red-light" : "text-muted-foreground",
                  )}
                >
                  Etapa {String(i + 1).padStart(2, "0")}
                </p>
                <h3
                  className={cn(
                    "text-display-2 mt-3 text-[1.9rem] transition-colors duration-500 sm:text-[2.2rem]",
                    on ? "text-foreground" : "text-foreground/50",
                  )}
                >
                  {s.label}
                </h3>
                <p className="text-muted-foreground mt-4 max-w-[36ch] text-[15px] leading-relaxed sm:text-base">
                  {s.text}
                </p>
              </li>
            )
          })}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-20">
          <ButtonLink href={site.whatsappDiagnostic} icon="whatsapp" size="lg">
            Começar pela conversa
          </ButtonLink>
          <p className="text-muted-foreground text-sm">
            Sem compromisso. O valor vem antes de qualquer decisão.
          </p>
        </div>
      </div>
    </section>
  )
}
