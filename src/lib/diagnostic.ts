/**
 * Conteúdo da página /diagnostico-digital. Voz: primeira pessoa (quem
 * analisa é quem fala). Sem preço, sem prazo fixo e sem promessa de
 * resultado: o diagnóstico vende clareza, não posição no Google.
 */

/** Sinais que o visitante pode reconhecer (e marcar). `say`: como o sinal
 *  entra na mensagem do WhatsApp, na voz de quem escreve. */
export const signals = [
  {
    id: "google",
    title: "Quase ninguém chega pelo Google.",
    text: "O site existe, mas não aparece quando alguém procura pelo que você vende.",
    say: "quase ninguém chega pelo Google",
  },
  {
    id: "ads",
    title: "Você anuncia e não sabe o que volta.",
    text: "Dá para ver os cliques. Quantos viraram contato, não.",
    say: "anuncio e não sei o que volta",
  },
  {
    id: "bounce",
    title: "As visitas chegam e vão embora.",
    text: "Pouca gente chama no WhatsApp ou preenche o formulário.",
    say: "as visitas não viram contato",
  },
  {
    id: "rival",
    title: "O concorrente aparece antes de você.",
    text: "Nas buscas que importam para o seu negócio, quem está na frente é outra empresa.",
    say: "o concorrente aparece antes no Google",
  },
  {
    id: "old",
    title: "O site envelheceu e ninguém sabe por onde começar.",
    text: "Lento no celular, difícil de atualizar, cheio de remendos. Refazer tudo ou corrigir partes?",
    say: "o site envelheceu e não sei por onde começar",
  },
] as const

export type SignalId = (typeof signals)[number]["id"]

/** As cinco frentes da análise. `finds`: o tipo de coisa que costuma aparecer. */
export const areas = [
  {
    id: "busca",
    name: "Google e busca orgânica",
    short: "SEO",
    text: "Se o Google encontra, entende e mostra as páginas certas do seu site.",
    finds: [
      "Páginas importantes fora do Google",
      "Títulos repetidos ou genéricos",
      "Serviço sem página própria",
      "Redirecionamentos e sitemap com erro",
    ],
  },
  {
    id: "celular",
    name: "Velocidade e celular",
    short: "Performance",
    text: "Como o site se comporta no celular, que é por onde chega a maior parte do público.",
    finds: [
      "Core Web Vitals reprovados",
      "Imagens e scripts pesados",
      "Botão de contato escondido",
      "Formulário longo demais",
    ],
  },
  {
    id: "dados",
    name: "Dados e medição",
    short: "Analytics",
    text: "Se dá para saber, com números confiáveis, de onde vêm os contatos.",
    finds: [
      "Clique no WhatsApp sem registro",
      "Search Console não configurado",
      "Conversão contada em dobro",
      "Campanha sem UTM",
    ],
  },
  {
    id: "contato",
    name: "Do clique ao contato",
    short: "Conversão",
    text: "O caminho até falar com você, e o que acontece com o contato depois.",
    finds: [
      "Página de anúncio que não conversa com o anúncio",
      "Chamada para ação fraca",
      "Formulário que envia e não chega a ninguém",
      "Contato sem resposta por falta de aviso",
    ],
    note: "Se você anuncia, analiso a página de destino e a medição. A gestão das campanhas não entra.",
  },
  {
    id: "concorrentes",
    name: "Concorrentes no Google",
    short: "Concorrência",
    text: "Quem aparece no seu lugar e o que eles têm que o seu site ainda não tem.",
    finds: [
      "Páginas dedicadas ao que você só cita",
      "Conteúdo que responde dúvidas do cliente",
      "Sites mais rápidos e mais bem organizados",
    ],
  },
] as const

/** Prioridade no plano de ação. */
export type Priority = "agora" | "depois" | "nao"

/**
 * Linhas do relatório de exemplo (ilustrativas: mostram o formato, não são
 * de um cliente). A última existe de propósito: o plano também diz o que
 * NÃO vale o investimento.
 */
export const reportRows: {
  issue: string
  where: string
  why: string
  effort: "baixo" | "médio" | "alto"
  priority: Priority
}[] = [
  {
    issue: "Cliques no WhatsApp não são medidos",
    where: "Google Analytics",
    why: "Sem isso, não dá para saber qual canal traz cliente.",
    effort: "baixo",
    priority: "agora",
  },
  {
    issue: "Página de serviços fora do Google",
    where: "Search Console",
    why: "É a página que mais vende e ninguém a encontra.",
    effort: "médio",
    priority: "agora",
  },
  {
    issue: "Imagens de 3 MB na página inicial",
    where: "Home, no celular",
    why: "Quase 6 s para abrir. Muita gente desiste antes.",
    effort: "baixo",
    priority: "agora",
  },
  {
    issue: "Formulário não avisa ninguém",
    where: "Página de contato",
    why: "Os pedidos ficam parados no painel do site.",
    effort: "baixo",
    priority: "depois",
  },
  {
    issue: "Refazer o site do zero",
    where: "Site inteiro",
    why: "Os problemas acima resolvem o principal por bem menos.",
    effort: "alto",
    priority: "nao",
  },
]

export const priorityLabel: Record<Priority, string> = {
  agora: "Agora",
  depois: "Pode esperar",
  nao: "Não vale agora",
}

/** O que a pessoa tem em mãos no fim. */
export const deliverables = [
  {
    title: "Relatório escrito para quem decide",
    text: "Sem jargão desnecessário. Quem programa também entende o que fazer.",
  },
  {
    title: "Cada problema explicado",
    text: "O que é, onde está, por que importa e quanto esforço exige.",
  },
  {
    title: "Plano em ordem de prioridade",
    text: "O que resolver agora, o que pode esperar e o que não vale o investimento.",
  },
  {
    title: "Comparação com concorrentes",
    text: "Nas buscas mais importantes para o seu negócio.",
  },
  {
    title: "Apresentação ao vivo",
    text: "Uma reunião online para mostrar os achados e tirar as dúvidas.",
  },
] as const

/** As quatro etapas. */
export const steps = [
  {
    label: "Conversa",
    text: "Entendo o seu negócio, o objetivo e o que incomoda hoje. Defino o escopo e passo o valor fechado.",
  },
  {
    label: "Acessos",
    text: "Você libera acesso só de leitura às ferramentas que tiver. Nada é alterado no seu site.",
  },
  {
    label: "Análise",
    text: "Reviso site, buscas, dados e o caminho do contato, ponto por ponto.",
  },
  {
    label: "Apresentação",
    text: "Mostro o que encontrei, em ordem de prioridade. O próximo passo é seu: com a sua equipe, com a sua agência ou comigo.",
  },
] as const

/** Para quem faz sentido (e para quem não faz). */
export const fit = {
  yes: [
    "Sua empresa tem site, e ele deveria trazer clientes, mas traz pouco.",
    "Você investe em anúncio ou conteúdo e não sabe direito o que funciona.",
    "Pensa em refazer o site e quer saber antes se precisa mesmo.",
    "Tem agência ou equipe e quer uma segunda opinião técnica.",
  ],
  no: [
    "Procura garantia de primeiro lugar no Google. Ninguém pode garantir isso com honestidade.",
    "Quer alguém para gerenciar campanhas de anúncio.",
    "Ainda não tem site. Aí a conversa é outra, e eu também ajudo.",
  ],
}

/** Perguntas frequentes (também viram FAQPage no JSON-LD). */
export const faq = [
  {
    q: "Quanto custa?",
    a: "Depende do tamanho do site e de quantas frentes entram na análise. Depois da primeira conversa, eu passo um valor fechado, antes de qualquer compromisso.",
  },
  {
    q: "Quanto tempo leva?",
    a: "Também depende do tamanho do site e de quando os acessos chegam. Combinamos a data da apresentação na primeira conversa, antes de começar.",
  },
  {
    q: "O que eu preciso fornecer?",
    a: "Uma conversa inicial e, se tiver, acesso de leitura ao Google Analytics, ao Search Console e ao painel do site. Eu mando o passo a passo para liberar cada um.",
  },
  {
    q: "Preciso ter Google Analytics instalado?",
    a: "Não. Se não tiver, isso já entra como um dos achados, e o restante é analisado pelo que é público.",
  },
  {
    q: "Você garante que vou aparecer em primeiro no Google?",
    a: "Não. Ninguém controla o Google, e quem garante posição está prometendo o que não pode cumprir. O que eu entrego é clareza: o que está travando o resultado e o que fazer, em ordem.",
  },
  {
    q: "Você também executa as melhorias?",
    a: "Sim, eu mesmo executo, se você quiser. Mas o plano é seu: pode ser implementado pela sua equipe, pela sua agência ou por mim.",
  },
  {
    q: "Funciona para qualquer plataforma?",
    a: "Sim: WordPress, Wix, Shopify, sites sob medida e outros. As recomendações levam em conta o que a sua plataforma permite mudar. Minha experiência mais profunda é em WordPress e Next.js.",
  },
  {
    q: "Já tenho agência. Faz sentido?",
    a: "Faz. O diagnóstico é um olhar de fora, sem conflito de interesse, e o relatório pode ir direto para a sua agência executar.",
  },
  {
    q: "Meus dados ficam seguros?",
    a: "Uso apenas acesso de leitura, e o que eu vejo fica entre nós.",
  },
] as const

/** Especialidades que sustentam o diagnóstico. */
export const skills = [
  "SEO técnico",
  "Core Web Vitals",
  "WordPress e Next.js",
  "Analytics e Search Console",
  "Landing pages",
  "Integrações e n8n",
] as const
