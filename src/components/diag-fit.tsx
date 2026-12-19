import { Check, X } from "lucide-react"
import { SectionLabel } from "@/components/kit/section-label"
import { SplitLines } from "@/components/kit/split-lines"
import { fit } from "@/lib/diagnostic"

/**
 * Para quem é (e para quem não é). O "não" filtra quem quer garantia de
 * posição ou gestão de anúncios, e dá confiança a quem fica.
 */
export function DiagFit() {
  return (
    <section
      aria-label="Para quem é"
      className="border-border relative border-t py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionLabel label="Para quem é" />
        <SplitLines
          as="h2"
          lines={["Faz sentido", <span key="b" className="text-muted-foreground">para você<span className="text-red-light">?</span></span>]}
          className="text-display text-h2 mt-8 lg:mt-10"
        />

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <div className="rounded-2xl border border-white/[0.09] bg-white/[0.02] p-6 sm:p-9 lg:col-span-7">
            <p className="text-label text-foreground flex items-center gap-3">
              <span aria-hidden className="bg-red-light block size-[7px]" />
              É para você se
            </p>
            <ul className="mt-7 space-y-5">
              {fit.yes.map((t) => (
                <li key={t} className="flex gap-4 text-base leading-relaxed sm:text-lg">
                  <span
                    aria-hidden
                    className="bg-red-primary mt-[0.3em] flex size-5 shrink-0 items-center justify-center rounded-full"
                  >
                    <Check className="size-3 text-white" strokeWidth={3} />
                  </span>
                  <span className="text-foreground/90">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-dashed border-white/[0.12] p-6 sm:p-9 lg:col-span-5">
            <p className="text-label text-muted-foreground flex items-center gap-3">
              <span aria-hidden className="block size-[7px] border border-white/40" />
              Não é para você se
            </p>
            <ul className="mt-7 space-y-5">
              {fit.no.map((t) => (
                <li key={t} className="flex gap-4 text-[15px] leading-relaxed sm:text-base">
                  <span
                    aria-hidden
                    className="mt-[0.25em] flex size-5 shrink-0 items-center justify-center rounded-full border border-white/20"
                  >
                    <X className="text-muted-foreground size-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
