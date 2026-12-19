import { Plus } from "lucide-react"
import { ButtonLink } from "@/components/kit/button-link"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { faq } from "@/lib/diagnostic"
import { site } from "@/lib/site"

/**
 * Perguntas frequentes em acordeão nativo (<details name>: abre uma por vez,
 * funciona sem JavaScript e o conteúdo fica no HTML para o Google). A altura
 * anima onde o navegador sabe (interpolate-size, em globals.css).
 */
export function DiagFaq() {
  return (
    <section
      id="perguntas"
      aria-label="Perguntas frequentes"
      className="relative py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] gap-y-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-12 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionLabel label="Perguntas" />
          <SplitLines
            as="h2"
            lines={["Dúvidas", <span key="b" className="text-muted-foreground">comuns<span className="text-red-light">.</span></span>]}
            className="text-display text-h2 mt-8 lg:mt-10"
          />
          <p className="text-muted-foreground mt-8 max-w-[32ch] text-base leading-relaxed sm:text-lg">
            Ficou alguma dúvida de fora? Pergunta direto, eu respondo.
          </p>
          <ButtonLink
            href={site.whatsappDiagnostic}
            icon="whatsapp"
            variant="ghost"
            className="mt-6"
          >
            Perguntar no WhatsApp
          </ButtonLink>
        </div>

        <div className="lg:col-span-7">
          {faq.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="faq-item group/faq border-border border-b first:border-t"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 outline-none select-none focus-visible:ring-2 focus-visible:ring-red-light/60 sm:py-7 [&::-webkit-details-marker]:hidden">
                <h3 className="text-display-2 group-open/faq:text-foreground text-foreground/80 text-[1.25rem] leading-[1.15] transition-colors duration-300 sm:text-[1.5rem]">
                  {f.q}
                </h3>
                <span
                  aria-hidden
                  className="group-open/faq:bg-red-primary group-open/faq:border-red-primary flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-[background-color,border-color] duration-300"
                >
                  <Plus className="size-4 transition-transform duration-500 ease-out-expo group-open/faq:rotate-45" />
                </span>
              </summary>
              <p className="text-muted-foreground max-w-[58ch] pr-12 pb-7 text-base leading-relaxed text-pretty sm:text-[17px]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
