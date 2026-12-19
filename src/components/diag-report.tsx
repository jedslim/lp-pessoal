"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import {
  deliverables,
  priorityLabel,
  reportRows,
  type Priority,
} from "@/lib/diagnostic"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

const badge: Record<Priority, string> = {
  agora: "bg-[#B8000D] text-white",
  depois: "bg-ink/[0.08] text-ink",
  nao: "text-ink-muted line-through decoration-ink/40",
}

/**
 * O que a pessoa recebe: à esquerda a lista, à direita uma folha do plano de
 * ação (exemplo de formato, não de cliente). A folha entra inclinada e se
 * endireita com a rolagem; as linhas aparecem uma a uma, em ordem de
 * prioridade, e a última é o que NÃO vale fazer.
 */
export function DiagReport() {
  const sheet = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sheet,
    offset: ["start end", "center 0.6"],
  })
  const rotate = useTransform(scrollYProgress, [0, 1], [3.5, 0])
  const y = useTransform(scrollYProgress, [0, 1], [60, 0])

  return (
    <section
      id="entrega"
      aria-label="O que você recebe"
      className="border-border relative overflow-x-clip border-t py-20 sm:py-28 lg:py-36"
    >
      {/* Brilho quente atrás da folha */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 right-[-10%] -z-10 size-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(72_6_9/0.55),transparent)]"
      />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <SectionLabel label="O que você recebe" />
            <SplitLines
              as="h2"
              lines={["O que fazer,", <span key="b" className="text-muted-foreground">em ordem<span className="text-red-light">.</span></span>]}
              className="text-display text-h2 mt-8 lg:mt-10"
            />
          </div>
          <p className="text-muted-foreground pb-h2-base max-w-[38ch] text-base leading-relaxed text-pretty sm:text-lg lg:col-span-5 lg:self-end">
            Apontar problema é fácil.{" "}
            <span className="text-foreground">
              O útil é saber o que resolver primeiro
            </span>
            , quanto esforço cada coisa exige e o que pode esperar.
          </p>
        </div>

        <div className="mt-14 grid gap-y-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <ol>
              {deliverables.map((d, i) => (
                <li
                  key={d.title}
                  className="border-border grid grid-cols-[2.25rem_1fr] gap-x-3 border-t py-5 last:border-b"
                >
                  <span className="text-label text-red-light pt-1 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-foreground text-[17px] leading-snug font-medium">
                      {d.title}
                    </p>
                    <p className="text-muted-foreground mt-1 text-[15px] leading-relaxed">
                      {d.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="text-muted-foreground mt-8 max-w-[46ch] text-sm leading-relaxed">
              A análise dos dados depende dos acessos que você liberar (Google
              Analytics, Search Console, painel do site). Sem eles, analiso o que
              é público e o relatório diz o que ficou de fora.
            </p>
          </div>

          {/* A folha do plano de ação */}
          <div className="lg:col-span-7 lg:pt-6">
            <motion.div
              ref={sheet}
              data-companion="report"
              data-tone="light"
              style={{ rotate, y }}
              className="bg-bone text-ink relative rounded-[4px] p-5 shadow-[0_50px_120px_-30px_rgb(0_0_0/0.85),0_0_0_1px_rgb(255_255_255/0.04)] will-change-transform motion-reduce:transform-none! sm:p-8 lg:sticky lg:top-28 lg:p-10"
            >
              <div className="bg-grid-ink pointer-events-none absolute inset-x-0 top-0 h-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

              <div className="border-ink/15 relative flex items-start justify-between gap-6 border-b pb-5">
                <div>
                  <p className="text-label text-[#B8000D]">Plano de ação</p>
                  <p className="text-display-2 mt-2 text-[1.5rem] sm:text-[1.9rem]">
                    Diagnóstico digital
                  </p>
                </div>
                <p className="text-label text-ink-muted text-right text-[10px]">
                  Exemplo
                  <br />
                  de formato
                </p>
              </div>

              {/* Cabeçalho das colunas (do sm para cima) */}
              <div className="text-label text-ink-muted relative mt-5 hidden grid-cols-[1fr_6.5rem_7.5rem] gap-4 text-[10px] sm:grid">
                <span>Problema</span>
                <span>Esforço</span>
                <span>Prioridade</span>
              </div>

              <motion.ol
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } } }}
                className="relative mt-3"
              >
                {reportRows.map((r) => (
                  <motion.li
                    key={r.issue}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                    }}
                    className={cn(
                      "border-ink/10 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 border-t py-4 sm:grid-cols-[1fr_6.5rem_7.5rem] sm:items-start",
                      r.priority === "nao" && "opacity-70",
                    )}
                  >
                    <div className="col-span-2 sm:col-span-1">
                      <p
                        className={cn(
                          "text-[15px] leading-snug font-medium sm:text-base",
                          r.priority === "nao" && "decoration-ink/40 line-through",
                        )}
                      >
                        {r.issue}
                      </p>
                      <p className="text-ink-muted mt-1 text-[13px] leading-snug sm:text-sm">
                        <span className="text-ink/70">{r.where}.</span> {r.why}
                      </p>
                    </div>
                    <p className="text-ink-muted font-mono text-[12px] sm:pt-1">
                      <span className="text-label mr-1.5 text-[9px] sm:hidden">Esforço</span>
                      <Effort level={r.effort} />
                    </p>
                    <p className="justify-self-end sm:justify-self-start sm:pt-0.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-1 font-mono text-[11px] leading-none whitespace-nowrap",
                          badge[r.priority],
                        )}
                      >
                        {priorityLabel[r.priority]}
                      </span>
                    </p>
                  </motion.li>
                ))}
              </motion.ol>

              <p className="border-ink/15 text-ink-muted relative mt-2 border-t pt-4 text-[13px] leading-relaxed">
                Cada item vem com onde está, por que importa e o esforço para
                corrigir. Linhas ilustrativas, não de um cliente.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Esforço em três barrinhas, como sinal de celular. */
function Effort({ level }: { level: "baixo" | "médio" | "alto" }) {
  const n = level === "baixo" ? 1 : level === "médio" ? 2 : 3
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="inline-flex items-end gap-[2px]">
        {[1, 2, 3].map((k) => (
          <span
            key={k}
            className={cn("w-[3px] rounded-[1px]", k <= n ? "bg-ink/70" : "bg-ink/15")}
            style={{ height: 4 + k * 3 }}
          />
        ))}
      </span>
      {level}
    </span>
  )
}
