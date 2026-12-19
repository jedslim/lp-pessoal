"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Check } from "lucide-react"
import { ButtonLink } from "@/components/kit/button-link"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { signals, type SignalId } from "@/lib/diagnostic"
import { whatsapp } from "@/lib/site"
import { cn } from "@/lib/utils"

/** O que o painel diz, conforme quantos sinais foram marcados. */
function verdict(n: number) {
  if (n === 0) return "Marque os sinais que você reconhece."
  if (n === 1) return "Um sinal já merece um olhar de perto."
  if (n < 4) return "Vale olhar o conjunto, não cada parte."
  return "Está na hora de olhar o conjunto."
}

/**
 * Sinais do problema como um checklist: o visitante marca o que reconhece,
 * o painel ao lado conta e responde, e a mensagem do WhatsApp já vai com os
 * sinais marcados. Quem chega aqui responde cinco perguntas em vez de ler
 * cinco parágrafos.
 */
export function DiagSignals() {
  const [on, setOn] = useState<SignalId[]>([])
  const toggle = (id: SignalId) =>
    setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))

  const picked = signals.filter((s) => on.includes(s.id))
  const message = picked.length
    ? `Olá, Jedson! Vim pela página de diagnóstico digital. Reconheci estes sinais: ${picked
        .map((s) => s.say)
        .join("; ")}. Meu site é: ___`
    : "Olá, Jedson! Vim pela página de diagnóstico digital. Meu site é: ___. O que mais me incomoda hoje é: ___"

  return (
    <section
      id="sinais"
      aria-label="Sinais"
      className="border-border relative border-t py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <SectionLabel label="Sinais" />
            <SplitLines
              as="h2"
              lines={[
                "Reconhece",
                "algum destes",
                <span key="s" className="text-muted-foreground">
                  sinais<span className="text-red-light">?</span>
                </span>,
              ]}
              className="text-display text-h2 mt-8 lg:mt-10"
            />
          </div>
          <p className="text-muted-foreground pb-h2-base max-w-[38ch] text-base leading-relaxed text-pretty sm:text-lg lg:col-span-5 lg:self-end">
            Site, anúncios e medição costumam ser montados em momentos
            diferentes, por pessoas diferentes. Cada parte funciona sozinha, mas
            ninguém olhou o conjunto.{" "}
            <span className="text-foreground">O diagnóstico é esse olhar.</span>
          </p>
        </div>

        <div className="mt-14 grid gap-y-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
          {/* Painel: contador, veredito e a conversa com os sinais marcados */}
          <div className="order-last lg:order-first lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.02] p-6 sm:p-8 lg:sticky lg:top-28">
              <p className="text-label text-muted-foreground">Sinais marcados</p>
              <p
                aria-live="polite"
                className="text-display mt-5 flex items-baseline text-[5.5rem] leading-none tabular-nums sm:text-[6.5rem]"
              >
                <span className="relative inline-block h-[0.9em] w-[0.75em] overflow-hidden">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={on.length}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "absolute inset-x-0 top-0 block",
                        on.length ? "text-red-light" : "text-foreground",
                      )}
                    >
                      {on.length}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-muted-foreground/60 text-[0.45em]">
                  /{signals.length}
                </span>
                <span className="sr-only"> sinais marcados</span>
              </p>

              {/* Régua: um segmento por sinal */}
              <div aria-hidden className="mt-6 flex gap-1.5">
                {signals.map((s) => (
                  <span
                    key={s.id}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors duration-500",
                      on.includes(s.id) ? "bg-red-light" : "bg-white/10",
                    )}
                  />
                ))}
              </div>

              <p className="text-foreground/90 mt-6 min-h-[3em] text-base leading-snug sm:text-[17px]">
                {verdict(on.length)}
              </p>

              <ButtonLink
                href={whatsapp(message)}
                icon="whatsapp"
                variant={on.length ? "primary" : "ghost"}
                className="mt-6 w-full justify-between"
              >
                {on.length ? "Enviar esses sinais" : "Falar sobre o meu site"}
              </ButtonLink>
              <p className="text-muted-foreground mt-3 text-[13px] leading-snug">
                {on.length
                  ? "A mensagem já vai com os sinais que você marcou."
                  : "Abre o WhatsApp com a mensagem pronta."}
              </p>
            </div>
          </div>

          <ul className="border-border border-t lg:col-span-8">
            {signals.map((s, i) => {
              const checked = on.includes(s.id)
              return (
                <li key={s.id} className="border-border border-b">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggle(s.id)}
                    className="group/sig relative flex w-full items-start gap-5 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-red-light/60 sm:gap-7 sm:py-7"
                  >
                    {/* Fundo que entra da esquerda ao marcar */}
                    <span
                      aria-hidden
                      className={cn(
                        "from-red-light/[0.07] pointer-events-none absolute inset-0 origin-left bg-gradient-to-r to-transparent transition-transform duration-700 ease-out-expo",
                        checked ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span
                      aria-hidden
                      className="text-muted-foreground relative mt-1.5 hidden w-6 pl-1 font-mono text-[11px] tabular-nums sm:block"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span
                        className={cn(
                          "text-display-2 block text-[1.45rem] leading-[1.05] transition-colors duration-500 sm:text-[1.85rem]",
                          checked ? "text-foreground" : "text-foreground/75 group-hover/sig:text-foreground",
                        )}
                      >
                        {s.title}
                      </span>
                      <span className="text-muted-foreground mt-2.5 block max-w-[50ch] text-[15px] leading-relaxed sm:text-base">
                        {s.text}
                      </span>
                    </span>
                    {/* A caixa de marcar */}
                    <span
                      aria-hidden
                      className={cn(
                        "relative mt-0.5 mr-1 flex size-8 shrink-0 items-center justify-center rounded-md border transition-[background-color,border-color] duration-300",
                        checked
                          ? "border-red-primary bg-red-primary"
                          : "border-white/20 group-hover/sig:border-white/45",
                      )}
                    >
                      <Check
                        className={cn(
                          "size-4 text-white transition-[opacity,scale] duration-300 ease-out-expo",
                          checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
                        )}
                        strokeWidth={3}
                      />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
