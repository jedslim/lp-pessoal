"use client"

import { useEffect, useRef, useState } from "react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react"
import { BrowserBar } from "@/components/work-browser"
import { cn } from "@/lib/utils"

/**
 * O que o scan "encontra" no site de exemplo. `y`/`x`: onde fica o pino, em
 * % da página. `side`: para que lado a anotação abre.
 */
const finds = [
  { tag: "SEO", text: "Título genérico, repetido em 12 páginas", x: 34, y: 20, side: "right" },
  { tag: "Velocidade", text: "Imagem de 3 MB: 5,8 s para abrir no celular", x: 79, y: 32, side: "left" },
  { tag: "Dados", text: "Clique no WhatsApp não é medido", x: 17, y: 44, side: "right" },
  { tag: "Conversão", text: "Formulário envia, mas não avisa ninguém", x: 46, y: 85, side: "left" },
] as const

/** Uma volta do scan (s) e quanto ele espera no fim, com tudo marcado. */
const SWEEP = 4.6
const HOLD = 2.6

/**
 * Hero do diagnóstico: um site genérico em wireframe, e uma linha de leitura
 * que desce por ele. Cada problema que ela cruza acende um pino e abre uma
 * anotação, como o revisor marcando a prova. No fim da página, o contador
 * fecha ("4 achados") e a volta recomeça.
 *
 * Só roda com a peça na tela. Reduced motion: tudo já marcado, sem linha.
 */
export function DiagScan({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" })
  // 0 → 1: altura da linha de leitura na página
  const scan = useMotionValue(0)
  const top = useTransform(scan, (v) => `${v * 100}%`)
  const [found, setFound] = useState(0)
  // Entre uma volta e outra a linha some antes de voltar ao topo
  const [resting, setResting] = useState(true)

  useMotionValueEvent(scan, "change", (v) => {
    const n = finds.filter((f) => f.y / 100 <= v).length
    setFound((cur) => (cur === n ? cur : n))
  })

  useEffect(() => {
    if (reduce || !inView) return
    let stop = false
    let ctl: ReturnType<typeof animate> | null = null
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
    const loop = async () => {
      while (!stop) {
        // Apaga a linha, limpa os achados e só então recomeça do topo
        setResting(true)
        await sleep(350)
        if (stop) break
        scan.set(0)
        await sleep(700)
        if (stop) break
        setResting(false)
        ctl = animate(scan, 1, { duration: SWEEP, ease: [0.45, 0.05, 0.55, 0.95] })
        await ctl
        if (stop) break
        await sleep(HOLD * 1000)
      }
    }
    loop()
    return () => {
      stop = true
      ctl?.stop()
    }
  }, [reduce, inView, scan])

  const shown = reduce ? finds.length : found
  const done = shown === finds.length

  return (
    <figure className={cn("relative", className)}>
      <div
        ref={ref}
        data-companion="scan"
        aria-hidden
        className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b0d] shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)]"
      >
        <BrowserBar host="seusite.com.br" />

        {/* A página de exemplo */}
        <div className="relative aspect-[16/12] sm:aspect-[16/11]">
          <Wireframe found={shown} />

          {/* Linha de leitura: um fio vermelho com rastro esmaecendo para cima */}
          {!reduce && (
            <motion.div
              style={{ top }}
              className={cn(
                "pointer-events-none absolute inset-x-0 -translate-y-full transition-opacity duration-300",
                resting ? "opacity-0" : "opacity-100",
              )}
            >
              <div className="h-16 bg-[linear-gradient(to_bottom,transparent,rgb(255_52_59/0.09))]" />
              <div className="bg-red-light h-px shadow-[0_0_12px_rgb(255_52_59/0.9)]" />
            </motion.div>
          )}

          {finds.map((f, i) => (
            <Pin key={f.tag} find={f} on={i < shown} />
          ))}
        </div>

        {/* Barra de status, como a de um editor */}
        <div className="flex h-9 items-center justify-between gap-4 border-t border-white/[0.07] bg-[#0e0e11] px-3.5 font-mono text-[11px] text-white/55">
          <span className="flex items-center gap-2">
            <span
              className={cn(
                "size-1.5 rounded-full transition-colors duration-500",
                done ? "bg-red-light" : "bg-white/30 animate-blink",
              )}
            />
            {done ? "Análise concluída" : "Analisando…"}
          </span>
          <span className="tabular-nums">
            <span className={cn(shown > 0 && "text-red-light")}>{shown}</span>{" "}
            {shown === 1 ? "achado" : "achados"}
          </span>
        </div>
      </div>

      {/* No celular as anotações não cabem na página: viram um log embaixo */}
      <ol aria-hidden className="mt-4 space-y-2 font-mono text-[11.5px] sm:hidden">
        {finds.map((f, i) => (
          <li
            key={f.tag}
            className={cn(
              "flex gap-2.5 transition-opacity duration-500",
              i < shown ? "opacity-100" : "opacity-25",
            )}
          >
            <span className="text-red-light w-[5.5rem] shrink-0 uppercase">{f.tag}</span>
            <span className="text-foreground/80">{f.text}</span>
          </li>
        ))}
      </ol>

      <figcaption className="text-muted-foreground mt-4 flex items-baseline justify-between gap-4 border-t border-white/[0.08] pt-3 text-[13px]">
        <span>
          <span className="text-label text-red-light">fig. 01</span>
          <span aria-hidden className="mx-2 text-white/25">
            /
          </span>
          Exemplo ilustrativo do que a análise encontra
        </span>
      </figcaption>
    </figure>
  )
}

/** Pino aceso no problema + anotação (do sm para cima). */
function Pin({ find, on }: { find: (typeof finds)[number]; on: boolean }) {
  const right = find.side === "right"
  return (
    <div
      className="absolute"
      style={{ left: `${find.x}%`, top: `${find.y}%` }}
    >
      {/* Pino: anel que pulsa uma vez ao acender */}
      <span
        className={cn(
          "absolute -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-500 ease-out-expo",
          on ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      >
        <span className="bg-red-light block size-2.5 rounded-full shadow-[0_0_0_4px_rgb(255_52_59/0.2),0_0_16px_rgb(255_52_59/0.8)]" />
        {on && (
          <span className="border-red-light/70 absolute inset-0 animate-ping rounded-full border [animation-iteration-count:2]" />
        )}
      </span>

      {/* Anotação: fio curto + etiqueta */}
      <span
        className={cn(
          "absolute top-0 hidden -translate-y-1/2 items-center sm:flex",
          right ? "left-2.5" : "right-2.5 flex-row-reverse",
        )}
      >
        <span
          className={cn(
            "bg-red-light/70 h-px w-5 transition-transform delay-100 duration-500 ease-out-expo",
            right ? "origin-left" : "origin-right",
            on ? "scale-x-100" : "scale-x-0",
          )}
        />
        <span
          className={cn(
            "w-max max-w-[12.5rem] rounded-md border border-white/10 bg-[#141417]/95 px-2.5 py-1.5 shadow-[0_12px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur-sm transition-[opacity,translate] delay-200 duration-500 ease-out-expo lg:max-w-[14rem]",
            on ? "translate-x-0 opacity-100" : right ? "-translate-x-2 opacity-0" : "translate-x-2 opacity-0",
          )}
        >
          <span className="text-label text-red-light block text-[9.5px]">{find.tag}</span>
          <span className="text-foreground/90 mt-0.5 block text-[12px] leading-snug">
            {find.text}
          </span>
        </span>
      </span>
    </div>
  )
}

/**
 * Site genérico em blocos: menu, título, botão, imagem, cards e formulário.
 * O bloco de cada achado ganha contorno vermelho quando o scan passa nele.
 */
function Wireframe({ found }: { found: number }) {
  const block = "absolute rounded-[3px] bg-white/[0.07]"
  const hit = (i: number) =>
    found > i ? "ring-1 ring-red-light/60 bg-red-light/[0.08]" : ""
  return (
    <div className="absolute inset-0">
      {/* Menu */}
      <div className={cn(block, "top-[5%] left-[6%] h-[3.2%] w-[11%] bg-white/[0.16]")} />
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={cn(block, "top-[5.6%] h-[2%] w-[7%]")}
          style={{ left: `${58 + i * 9}%` }}
        />
      ))}
      <div className="absolute inset-x-0 top-[12%] h-px bg-white/[0.05]" />

      {/* Título, texto e botão */}
      <div className={cn(block, "top-[18%] left-[6%] h-[5%] w-[46%] bg-white/[0.14] transition-[background-color,box-shadow] duration-500", hit(0))} />
      <div className={cn(block, "top-[25%] left-[6%] h-[5%] w-[34%] bg-white/[0.14] transition-[background-color,box-shadow] duration-500", hit(0))} />
      <div className={cn(block, "top-[33%] left-[6%] h-[2%] w-[40%]")} />
      <div className={cn(block, "top-[36.5%] left-[6%] h-[2%] w-[30%]")} />
      <div
        className={cn(
          "absolute top-[41%] left-[6%] h-[6.5%] w-[18%] rounded-full bg-white/[0.12] transition-[background-color,box-shadow] duration-500",
          hit(2),
        )}
      />

      {/* Imagem pesada */}
      <div
        className={cn(
          "absolute top-[17%] left-[60%] h-[32%] w-[34%] overflow-hidden rounded-md bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.06)_0_1px,transparent_1px_9px)] ring-1 ring-white/[0.06] transition-[background-color,box-shadow] duration-500",
          hit(1),
        )}
      />

      {/* Cards */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute top-[57%] h-[17%] w-[27.3%] rounded-md bg-white/[0.04] ring-1 ring-white/[0.05]"
          style={{ left: `${6 + i * 30}%` }}
        >
          <div className="absolute top-[18%] left-[10%] h-[14%] w-[40%] rounded-[2px] bg-white/[0.12]" />
          <div className="absolute top-[45%] left-[10%] h-[9%] w-[75%] rounded-[2px] bg-white/[0.06]" />
          <div className="absolute top-[63%] left-[10%] h-[9%] w-[55%] rounded-[2px] bg-white/[0.06]" />
        </div>
      ))}

      {/* Formulário */}
      <div
        className={cn(
          "absolute top-[80%] left-[6%] h-[11%] w-[88%] rounded-md bg-white/[0.03] ring-1 ring-white/[0.05] transition-[background-color,box-shadow] duration-500",
          hit(3),
        )}
      >
        <div className="absolute top-[30%] left-[3%] h-[40%] w-[30%] rounded-[3px] bg-white/[0.07]" />
        <div className="absolute top-[30%] left-[36%] h-[40%] w-[30%] rounded-[3px] bg-white/[0.07]" />
        <div className="absolute top-[30%] right-[3%] h-[40%] w-[24%] rounded-full bg-white/[0.14]" />
      </div>
    </div>
  )
}
