import type { Metadata } from "next"
import { AmbientLight } from "@/components/ambient-light"
import { CursorCompanion } from "@/components/cursor-companion"
import { DiagAreas } from "@/components/diag-areas"
import { DiagAuthor } from "@/components/diag-author"
import { DiagCta } from "@/components/diag-cta"
import { DiagFaq } from "@/components/diag-faq"
import { DiagFit } from "@/components/diag-fit"
import { DiagHero } from "@/components/diag-hero"
import { DiagReport } from "@/components/diag-report"
import { DiagSignals } from "@/components/diag-signals"
import { DiagSteps } from "@/components/diag-steps"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SmoothScroll } from "@/components/smooth-scroll"
import { areas, faq } from "@/lib/diagnostic"
import { site } from "@/lib/site"

const path = "/diagnostico-digital"
const title = "Diagnóstico Digital e Auditoria de Site | JEDTEC"
const description =
  "Análise do seu site e da sua presença no Google: SEO, velocidade, medição de dados e conversão. Você recebe um plano do que corrigir, em ordem de prioridade."
const ogTitle = "Diagnóstico digital do seu site | JEDTEC"
const ogDescription =
  "Descubra o que impede seu site de gerar clientes. Análise de SEO, velocidade, dados e conversão, com plano de ação priorizado."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "diagnóstico digital",
    "auditoria de site",
    "auditoria SEO",
    "análise de site",
    "Core Web Vitals",
    "Google Analytics",
    "Search Console",
    "Jedson Santos",
    "JEDTEC",
  ],
  alternates: { canonical: path },
  // O openGraph da página substitui o do layout inteiro: repete tipo,
  // idioma e nome do site (a imagem vem do opengraph-image.tsx da pasta)
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "JEDTEC",
    url: path,
    title: ogTitle,
    description: ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
  },
}

/** Serviço, trilha de navegação e perguntas, para o Google entender a página. */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Diagnóstico digital",
    alternateName: ["Auditoria de site", "Auditoria SEO"],
    serviceType: "Auditoria de site e SEO",
    description,
    url: `${site.url}${path}`,
    areaServed: { "@type": "Country", name: "Brasil" },
    provider: {
      "@type": "Person",
      name: site.name,
      url: site.url,
      jobTitle: "Desenvolvedor Full Stack",
      brand: { "@type": "Brand", name: "JEDTEC" },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "O que entra na análise",
      itemListElement: areas.map((a) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: a.name, description: a.text },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Diagnóstico digital",
        item: `${site.url}${path}`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
]

/**
 * Diagnóstico digital: página de serviço para quem decide (dono ou gestor
 * de PME). Cada seção responde uma pergunta só, na ordem em que ela aparece
 * na cabeça de quem lê: tenho esse problema? o que você olha? o que eu
 * recebo? como funciona? é para mim? quem é você? e as dúvidas.
 */
export default function DiagnosticoDigital() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SmoothScroll />
      <AmbientLight />
      <SiteHeader />
      <main id="conteudo" className="relative">
        <DiagHero />
        <DiagSignals />
        <DiagAreas />
        <DiagReport />
        <DiagSteps />
        <DiagFit />
        <DiagAuthor />
        <DiagFaq />
        <DiagCta />
      </main>
      <SiteFooter />
      <CursorCompanion />
    </>
  )
}
