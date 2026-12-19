"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react"
import { Info, Plus } from "lucide-react"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { scrollToTarget } from "@/components/smooth-scroll"
import { areas } from "@/lib/diagnostic"
import { cn } from "@/lib/utils"

// Mesma condição do variant `pin` em globals.css
const PIN_QUERY = "(min-width: 1024px) and (min-height: 760px)"
const COUNT = areas.length

function subscribe(cb: () => void) {
  const m = window.matchMedia(PIN_QUERY)
  m.addEventListener("change", cb)
  return () => m.removeEventListener("change", cb)
}

function usePinned() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PIN_QUERY).matches,
    () => false,
  )
}

/**
 * As cinco frentes como um acordeão. Em tela grande e alta, a lista fica
 * fixa enquanto a página rola e a rolagem decide qual frente está aberta;
 * um filete vermelho mostra quanto falta para a próxima. Em telas menores
 * vira um acordeão comum, aberto pelo toque.
 */
export function DiagAreas() {
  const track = useRef<HTMLDivElement>(null)
  const pinned = usePinned()
  const [scrollOpen, setScrollOpen] = useState(0)
  const [tapOpen, setTapOpen] = useState<number | null>(0)

  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  })

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return
    setScrollOpen(Math.min(COUNT - 1, Math.floor(p * COUNT)))
  })

  const open = pinned ? scrollOpen : tapOpen

  function select(i: number) {
    if (!pinned) {
      setTapOpen((cur) => (cur === i ? null : i))
      return
    }
    // Fixado: leva a rolagem até o trecho daquela frente
    const el = track.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    scrollToTarget(top + (span * (i + 0.2)) / COUNT)
  }

  return (
    <section
      id="analise"
      aria-label="O que eu analiso"
      className="relative pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-36 pin:pb-4"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <SectionLabel label="O que eu analiso" />
            <SplitLines
              as="h2"
              lines={["Cinco frentes,", <span key="b" className="text-muted-foreground">um olhar só<span className="text-red-light">.</span></span>]}
              className="text-display text-h2 mt-8 lg:mt-10"
            />
          </div>
          <p className="text-muted-foreground pb-h2-base max-w-[40ch] text-base leading-relaxed text-pretty sm:text-lg lg:col-span-5 lg:self-end">
            Não é relatório automático de ferramenta.{" "}
            <span className="text-foreground">
              Eu reviso cada ponto, cruzo com o objetivo do seu negócio
            </span>{" "}
            e separo o que é urgente do que pode esperar.
          </p>
        </div>

        {/* Trilho alto só no modo fixo: a altura extra é o percurso da rolagem */}
        <div ref={track} className="relative mt-14 lg:mt-20 pin:mt-0 pin:h-[340svh]">
          <div className="pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center pin:pt-14">
            <ol className="border-border border-t">
              {areas.map((a, i) => (
                <AreaRow
                  key={a.id}
                  area={a}
                  index={i}
                  open={open === i}
                  progress={scrollYProgress}
                  onSelect={() => select(i)}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function AreaRow({
  area: a,
  index: i,
  open,
  progress,
  onSelect,
}: {
  area: (typeof areas)[number]
  index: number
  open: boolean
  progress: MotionValue<number>
  onSelect: () => void
}) {
  // Quanto da frente atual já foi percorrido (0 → 1)
  const fill = useTransform(progress, (p) =>
    Math.min(1, Math.max(0, p * COUNT - i)),
  )
  const btnId = `area-${a.id}`
  const panelId = `area-${a.id}-panel`

  return (
    <li className="group/area border-border relative grid gap-x-12 border-b lg:grid-cols-12">
      {/* Filete de progresso: só no modo fixo, na frente aberta */}
      <motion.span
        aria-hidden
        style={{ scaleX: fill }}
        className={cn(
          "bg-red-light absolute -top-px left-0 hidden h-px w-full origin-left transition-opacity duration-500 pin:block",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <h3 className="lg:col-span-6">
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onSelect}
          className="flex w-full cursor-pointer items-center gap-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-red-light/60 sm:gap-7 lg:py-[1.15rem]"
        >
          <span
            aria-hidden
            // Vazado fechado; aberto enche de vermelho
            className={cn(
              "text-display w-[2.2ch] shrink-0 text-[2.4rem] leading-none transition-[color,-webkit-text-stroke-color] duration-500 [-webkit-text-stroke:1px_rgb(255_255_255/0.35)] motion-reduce:transition-none sm:text-[2.8rem] lg:text-[3rem]",
              open
                ? "text-red-light [-webkit-text-stroke-color:var(--red-light)]"
                : "text-transparent group-hover/area:[-webkit-text-stroke-color:var(--red-light)]",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1">
            <span className="text-label text-muted-foreground block text-[10px]">
              {a.short}
            </span>
            <span
              className={cn(
                "text-display-2 mt-1.5 block text-[1.35rem] leading-[1.05] transition-colors duration-500 motion-reduce:transition-none sm:text-[1.7rem] lg:text-[1.6rem] xl:text-[1.9rem]",
                open ? "text-foreground" : "text-foreground/45 group-hover/area:text-foreground/80",
              )}
            >
              {a.name}
            </span>
          </span>
          <Plus
            aria-hidden
            className={cn(
              "text-muted-foreground size-5 shrink-0 transition-transform duration-500 motion-reduce:transition-none lg:hidden",
              open && "text-red-light rotate-45",
            )}
          />
        </button>
      </h3>

      {/* Altura animada pelo truque das linhas do grid (0fr → 1fr) */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-700 ease-out-expo motion-reduce:transition-none lg:col-span-6",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={cn(
              "pb-7 transition-[opacity,translate] duration-700 ease-out-expo motion-reduce:transition-none lg:pt-[1.15rem] lg:pb-8",
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
            )}
          >
            <p className="text-foreground/90 max-w-[50ch] text-base leading-relaxed sm:text-lg">
              {a.text}
            </p>
            <p className="text-label text-muted-foreground mt-5 text-[10px]">
              Costuma aparecer
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {a.finds.map((f, k) => (
                <li
                  key={f}
                  style={{ transitionDelay: open ? `${200 + k * 70}ms` : "0ms" }}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-500 motion-reduce:transition-none sm:text-sm",
                    open
                      ? "border-red-light/40 text-foreground bg-white/[0.03]"
                      : "border-white/10 text-foreground/70",
                  )}
                >
                  <span
                    aria-hidden
                    style={{ transitionDelay: open ? `${200 + k * 70}ms` : "0ms" }}
                    className={cn(
                      "size-[5px] shrink-0 transition-colors duration-500 motion-reduce:transition-none",
                      open ? "bg-red-light" : "bg-white/30",
                    )}
                  />
                  {f}
                </li>
              ))}
            </ul>
            {"note" in a && (
              <p className="text-muted-foreground mt-5 flex max-w-[56ch] gap-2.5 text-sm leading-relaxed">
                <Info aria-hidden className="text-red-light mt-0.5 size-4 shrink-0" />
                {a.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}
