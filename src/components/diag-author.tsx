"use client"

import { useRef, useState, type PointerEvent } from "react"
import Image from "next/image"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { AboutFigure } from "@/components/about-figure"
import { AboutSheet } from "@/components/about-sheet"
import { ButtonLink } from "@/components/kit/button-link"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { skills } from "@/lib/diagnostic"
import { projects } from "@/lib/projects"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Marcas da Agência ILI em que fiz a implementação. */
const brands = projects.filter((p) => p.agency === "Agência ILI")

const SPRING = { stiffness: 260, damping: 28, mass: 0.5 }

/**
 * Quem faz o diagnóstico, na folha clara (a mesma do Sobre da home): o
 * retrato, por que um dev olha diferente e as marcas em que já trabalhei.
 * Passando o mouse numa marca, o mockup do site acompanha o cursor.
 */
export function DiagAuthor() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section
      id="quem-faz"
      ref={ref}
      aria-label="Quem faz o diagnóstico"
      data-tone="light"
      className="text-ink relative isolate py-24 sm:py-28 lg:py-40"
    >
      <AboutSheet target={ref} />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-ink/15 border-b pb-5">
          <SectionLabel
            label="Quem faz"
            tone="light"
            className="[&>span:first-child]:text-[#B8000D]"
          />
        </div>

        <SplitLines
          as="h2"
          lines={[
            "Quem analisa",
            <span key="b" className="text-ink-muted">
              é quem constrói<span className="text-[#B8000D]">.</span>
            </span>,
          ]}
          className="text-display mt-14 text-[clamp(2.6rem,10vw,8rem)] sm:mt-20 lg:mt-24"
        />

        <div className="mt-16 grid gap-16 sm:mt-24 lg:mt-28 lg:grid-cols-[minmax(0,5fr)_1px_minmax(0,6fr)] lg:gap-x-14 xl:gap-x-20">
          <AboutFigure
            fig="fig. 07"
            className="mx-auto w-full max-w-[30rem] lg:sticky lg:top-28 lg:max-w-none lg:self-start"
          />

          <div aria-hidden className="bg-ink/10 hidden lg:block" />

          <div className="min-w-0">
            <div className="max-w-[38rem]">
              <p className="text-[1.3rem] leading-[1.45] tracking-[-0.012em] text-pretty sm:text-[1.6rem]">
                Sou {site.name}, desenvolvedor full stack. Há mais de 4 anos
                coloco sites, sistemas e automações no ar.
              </p>
              <p className="text-ink-muted mt-7 text-base leading-relaxed text-pretty sm:text-lg">
                É daí que parte o diagnóstico:{" "}
                <strong className="text-ink font-medium">
                  eu sei como um site é feito por dentro
                </strong>
                , onde ele costuma travar e o que dá para corrigir sem refazer
                tudo. Cada recomendação já considera o que a sua plataforma
                permite e quanto trabalho exige.
              </p>
              <p className="text-ink-muted mt-4 text-base leading-relaxed text-pretty sm:text-lg">
                E você fala direto comigo, do primeiro contato à apresentação.
              </p>
            </div>

            <ul aria-label="Especialidades" className="mt-10 flex max-w-[38rem] flex-wrap gap-2">
              {skills.map((s) => (
                <li
                  key={s}
                  className="border-ink/15 rounded-full border px-3.5 py-1.5 font-mono text-[12px] tracking-wide"
                >
                  {s}
                </li>
              ))}
            </ul>

            <Brands />

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="/portfolio" variant="dark" size="lg" external={false}>
                Ver portfólio
              </ButtonLink>
              <ButtonLink href={site.linkedin} variant="ink-ghost" size="lg">
                LinkedIn
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Lista das marcas; o mockup do site acompanha o cursor (só com mouse). */
function Brands() {
  const reduce = useReducedMotion()
  const [hot, setHot] = useState<string | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)
  const box = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    // Na vertical segue o cursor; na horizontal só balança um pouco, numa
    // coluna à direita (o nome da marca fica sempre à vista)
    x.set((e.clientX - r.left - r.width / 2) * 0.15)
    y.set(e.clientY - r.top)
  }
  const current = brands.find((b) => b.slug === hot)

  return (
    <div
      ref={box}
      onPointerMove={onMove}
      onPointerLeave={() => setHot(null)}
      className="relative mt-14 max-w-[38rem]"
    >
      <p className="text-label text-ink-muted">Sites que desenvolvi na Agência ILI</p>
      <ul className="border-ink/15 mt-4 border-t">
        {brands.map((b) => (
          <li key={b.slug} className="border-ink/10 border-b">
            <a
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHot(b.slug)}
              onFocus={() => setHot(null)}
              className="group/brand flex items-baseline justify-between gap-4 py-4 outline-none focus-visible:ring-2 focus-visible:ring-[#B8000D]/50"
            >
              <span className="text-display-2 group-hover/brand:text-ink text-[1.35rem] text-ink/80 transition-[color,translate] duration-500 ease-out-expo group-hover/brand:translate-x-2 sm:text-[1.6rem]">
                {b.name}
              </span>
              <span className="text-ink-muted flex shrink-0 items-center gap-3 text-[13px]">
                <span className="hidden sm:inline">{b.segment}</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 ease-out-expo group-hover/brand:rotate-45"
                />
                <span className="sr-only">(abre em nova aba)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* Mockup que acompanha o cursor */}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute top-0 left-[46%] z-10 hidden lg:block"
        >
          <AnimatePresence>
            {current && (
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "absolute top-0 left-0 w-[19rem] -translate-y-1/2 overflow-hidden rounded-md shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] ring-1 ring-black/10",
                )}
              >
                <Image
                  src={current.image}
                  alt=""
                  width={1672}
                  height={941}
                  sizes="304px"
                  className="h-auto w-full"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
