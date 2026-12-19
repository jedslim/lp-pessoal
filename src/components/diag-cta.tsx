"use client"

import { motion } from "motion/react"
import { ButtonLink } from "@/components/kit/button-link"
import { Magnetic } from "@/components/kit/magnetic"
import { site } from "@/lib/site"

const EASE = [0.22, 1, 0.36, 1] as const

/** Cada linha do título sobe e aparece (sem máscara). */
const rise = {
  hidden: { opacity: 0, y: "0.4em" },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Fecho: a frase-conceito da página, com "problema" grifado à mão pelo
 * revisor (o traço se desenha ao entrar), e a conversa no WhatsApp.
 */
export function DiagCta() {
  return (
    <section
      id="solicitar"
      aria-label="Solicitar diagnóstico"
      className="border-border relative isolate overflow-hidden border-t pt-24 pb-28 sm:pt-32 sm:pb-36 lg:pt-40 lg:pb-44"
    >
      {/* Luz vermelha subindo do chão */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(60%_80%_at_50%_100%,rgb(133_8_14/0.45),transparent)]"
      />
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(60%_60%_at_50%_60%,black,transparent)]"
      />

      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <p className="text-label text-muted-foreground flex items-center gap-3">
          <span aria-hidden className="bg-red-light/70 h-px w-8 sm:w-12" />
          Diagnóstico digital
          <span aria-hidden className="bg-red-light/70 h-px w-8 sm:w-12" />
        </p>

        {/* Sem a máscara do SplitLines: o grifo passa da borda da linha.
            A premissa encolhe em `em`, como no statement do Sobre */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="text-display mt-10 text-[clamp(2.1rem,9vw,8.5rem)]"
        >
          <motion.span variants={rise} className="text-muted-foreground block text-[0.32em] leading-[1.1] font-semibold tracking-[-0.022em]">
            Antes de investir mais,
          </motion.span>
          <motion.span variants={rise} className="mt-[0.25em] block">
            saiba onde está
          </motion.span>
          <motion.span variants={rise} className="block">
            o <Underlined>problema</Underlined>.
          </motion.span>
        </motion.h2>

        <p className="text-muted-foreground mt-10 max-w-[46ch] text-base leading-relaxed text-pretty sm:text-lg">
          Me conte sobre a sua empresa e mande o endereço do site. Eu respondo
          pessoalmente e, se o diagnóstico fizer sentido para o seu caso,
          explico como funciona e quanto custa.
        </p>

        {/* Alvo do cursor de vidro (o Magnetic se mexe; o alvo fica parado) */}
        <div data-companion="cta" className="mt-10">
          <Magnetic>
            <ButtonLink href={site.whatsappDiagnostic} icon="whatsapp" size="lg">
              Conversar sobre o diagnóstico
            </ButtonLink>
          </Magnetic>
        </div>
        <p className="text-muted-foreground mt-5 text-sm">
          Pelo WhatsApp, com a mensagem já escrita. Sem compromisso.
        </p>
      </div>
    </section>
  )
}

/** Os dois traços do grifo: um longo e um de volta, mais curto. */
const STROKES = [
  "M 4 14 C 90 6, 230 4, 396 10",
  "M 30 30 C 130 22, 250 20, 352 26",
]

/**
 * Palavra grifada à mão (SVG), como o revisor marcando a prova: dois traços
 * que se desenham por baixo dela quando entra na tela.
 */
function Underlined({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 400 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-[88%] left-[-2%] h-[0.3em] w-[104%] overflow-visible"
      >
        {STROKES.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="var(--red-light)"
            strokeWidth={i ? 3 : 4}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: i ? 0.45 : 0.7, delay: 0.7 + i * 0.6, ease: EASE }}
            style={{ filter: "drop-shadow(0 0 8px rgb(255 52 59 / 0.55))" }}
          />
        ))}
      </svg>
    </span>
  )
}
