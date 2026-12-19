import { DiagScan } from "@/components/diag-scan"
import { ButtonLink } from "@/components/kit/button-link"
import { SplitLines } from "@/components/kit/split-lines"
import { site } from "@/lib/site"

/**
 * Abertura do /diagnostico-digital: a pergunta que o dono da empresa já se
 * faz, o que eu olho e o que ele recebe. À direita, o scan demonstrando o
 * serviço em vez de descrevê-lo.
 */
export function DiagHero() {
  return (
    <section
      aria-label="Diagnóstico digital"
      className="relative pt-32 pb-20 sm:pt-40 lg:pt-36 lg:pb-28"
    >
      {/* Papel milimetrado sumindo para baixo, atrás do scan */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(80%_70%_at_75%_35%,black,transparent)]"
      />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-y-16 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-6">
            {/* O rótulo faz parte do H1: a palavra-chave abre o título sem
                pesar no visual */}
            <SplitLines
              as="h1"
              immediate
              lines={[
                <span
                  key="k"
                  className="text-label text-muted-foreground mb-8 flex items-center gap-3 font-normal tracking-[0.18em] [font-stretch:normal] lg:mb-10"
                >
                  <span aria-hidden className="bg-red-light/70 h-px w-8 shrink-0 sm:w-12" />
                  Diagnóstico digital<span className="sr-only">:</span>
                </span>,
                "O que impede",
                "seu site de",
                <span key="l3" className="text-muted-foreground">
                  gerar clientes<span className="text-red-light">?</span>
                </span>,
              ]}
              className="text-display text-[clamp(2.2rem,9.4vw,4.6rem)] lg:text-[clamp(3rem,4.9vw,4.6rem)]"
            />

            <p className="text-muted-foreground mt-8 max-w-[44ch] text-base leading-relaxed text-pretty sm:text-lg lg:mt-10">
              <span className="text-foreground">
                Eu analiso como sua empresa aparece no Google, como o site
                carrega, o que está sendo medido e o que acontece entre o clique
                e o contato.
              </span>{" "}
              No fim, você recebe a lista do que corrigir, em ordem de
              prioridade.
            </p>

            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={site.whatsappDiagnostic} icon="whatsapp" size="lg">
                Solicitar diagnóstico
              </ButtonLink>
              <ButtonLink href="#analise" variant="ghost" size="lg" external={false}>
                Ver o que eu analiso
              </ButtonLink>
            </div>
            <p className="text-muted-foreground mt-4 text-sm">
              Abre o WhatsApp com a mensagem pronta. Quem responde sou eu.
            </p>

            <p className="text-label text-muted-foreground mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.08] pt-6 lg:mt-14">
              <span className="text-foreground">{site.name}</span>
              <span aria-hidden className="bg-red-light/80 size-[5px]" />
              <span>Dev full stack</span>
              <span aria-hidden className="bg-red-light/80 size-[5px]" />
              <span>80+ projetos no ar</span>
            </p>
          </div>

          <DiagScan className="lg:col-span-6" />
        </div>
      </div>
    </section>
  )
}
