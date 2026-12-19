"use client"

import { motion } from "motion/react"
import { Info } from "lucide-react"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { areas } from "@/lib/diagnostic"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * As cinco frentes, como as linhas de um laudo: número vazado, o nome, uma
 * frase do que é olhado e os achados típicos em etiquetas. No hover o número
 * enche de vermelho e as etiquetas acendem uma a uma.
 */
export function DiagAreas() {
  return (
    <section
      id="analise"
      aria-label="O que eu analiso"
      className="relative py-20 sm:py-28 lg:py-36"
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

        <ol className="border-border mt-14 border-t lg:mt-20">
          {areas.map((a, i) => (
            <motion.li
              key={a.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
              className="group/area border-border relative grid gap-x-12 gap-y-5 border-b py-9 sm:py-11 lg:grid-cols-12 lg:py-12"
            >
              {/* Filete vermelho que cresce na borda de cima no hover */}
              <span
                aria-hidden
                className="bg-red-light absolute -top-px left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-out-expo group-hover/area:scale-x-100"
              />

              <div className="flex items-start gap-5 sm:gap-8 lg:col-span-5">
                <span
                  aria-hidden
                  // Vazado em repouso; no hover enche (cor e contorno no vermelho)
                  className="text-display group-hover/area:text-red-light w-[2.2ch] shrink-0 text-[2.6rem] text-transparent transition-[color,-webkit-text-stroke-color] duration-500 [-webkit-text-stroke:1px_rgb(255_255_255/0.35)] group-hover/area:[-webkit-text-stroke-color:var(--red-light)] sm:text-[3.4rem] lg:text-[4rem]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1 sm:pt-2">
                  <p className="text-label text-muted-foreground">{a.short}</p>
                  <h3 className="text-display-2 mt-2.5 text-[1.6rem] leading-[1.02] sm:text-[2rem] lg:text-[2.2rem]">
                    {a.name}
                  </h3>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pt-2">
                <p className="text-foreground/90 max-w-[48ch] text-base leading-relaxed sm:text-lg">
                  {a.text}
                </p>
                <p className="text-label text-muted-foreground mt-6 text-[10px]">
                  Costuma aparecer
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {a.finds.map((f, k) => (
                    <li
                      key={f}
                      style={{ transitionDelay: `${k * 70}ms` }}
                      className="text-foreground/80 group-hover/area:border-red-light/40 group-hover/area:text-foreground flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[13px] transition-colors duration-500 sm:text-sm"
                    >
                      <span
                        aria-hidden
                        style={{ transitionDelay: `${k * 70}ms` }}
                        className="group-hover/area:bg-red-light size-[5px] shrink-0 bg-white/30 transition-colors duration-500"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                {"note" in a && (
                  <p className={cn("text-muted-foreground mt-5 flex max-w-[56ch] gap-2.5 text-sm leading-relaxed")}>
                    <Info aria-hidden className="text-red-light mt-0.5 size-4 shrink-0" />
                    {a.note}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
