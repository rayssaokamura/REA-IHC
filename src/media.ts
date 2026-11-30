// Vídeos e materiais de cada aula. Para publicar um vídeo, preencha "videoUrl"
// com um link do YouTube ou um arquivo .mp4. Legendas: "captionsUrl" (.vtt).
export interface ModuleMedia {
  videoUrl?: string;
  captionsUrl?: string;
  transcript?: string;
  materials?: { label: string; url: string }[];
  exercises?: string[];
}

export const MEDIA: Record<string, ModuleMedia> = {
  "o-que-e-ihc": {
     videoUrl: `${import.meta.env.BASE_URL}videos/modulo1.mp4`,
    materials: [
      { label: "O que é interação humano-computador (IHC)?", url: "https://www.figma.com/resource-library/human-computer-interaction/" },
      { label: "Introdução à Acessibilidade na Web — W3C", url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/pt-BR" },
    ],
  },
  "boa-interface": {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo2.mp4`,
    materials: [
      { label: "10 Heurísticas de Nielsen", url: "https://www.softdesign.com.br/blog/heuristicas-de-nielsen/" },
      { label: "Desenvolvimento e aplicação de modelo descritivo-normativo análise de websites", url: "https://apps.univesp.br/recursos-para-um-bom-design/" },
    ],
  },
  "hierarquia-visual":{
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo3.mp4`,
    materials: [
      { label: "O que é Hierarquia visual: o que é, por que importa e como ela organiza a percepção", url: "https://4ed.com.br/dicionario/hierarquia-visual/" },
      { label: "12 Princípios básicos de hierarquia visual que você precisa saber", url: "https://visme.co/blog/pt-br/hierarquia-visual/" },
    ]
  },
  "cores-e-contraste": {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo4.mp4`,
    materials: [
      { label: "Acessibilidade e contraste de cores: o que é e como aplicar no seu site", url: "https://www.iubenda.com/pt-br/help/185090-acessibilidade-e-contraste-de-cores-o-que-e-e-como-aplicar-no-seu-site/" },
      { label: "Contraste, Cor e Tipografia", url: "https://www.enap.gov.br/educacao-e-capacitacao/rotas/capsulas/contraste-cor-e-tipografia/" },
    ],
  },
  tipografia: {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo5.mp4`,
    materials: [
      { label: "Tipografia em design", url: "https://www.figma.com/pt-br/resource-library/tipografia-em-design/" },
    ],
  },
  "botoes-e-feedback": {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo6.mp4`,
    materials: [
      { label: "10 exemplos de botões de feedback para sites", url: "https://usersnap.com/blog/website-feedback-button/" },
    ],
  },
  "navegacao": {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo7.mp4`,
    materials: [
      { label: "NN/g — Information Foraging", url: "https://www.nngroup.com/articles/information-foraging/" },
      { label: "W3C — Navegação por teclado", url: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
    ],
  },
  acessibilidade: {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo8.mp4`,
    materials: [
      { label: "acessibilidade-digital", url: "https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital" },
      { label: "Acessibilidade para sites", url: "https://materiais.equalweb.com.br/conformidade-legal-e-autoridade-digital?utm_source=google&utm_medium=cpc&utm_campaign=rcs-pesquisa-alta-intencao&utm_content=199528894042&utm_term=accessibility&gad_source=1&gad_campaignid=23988815228&gbraid=0AAAAADO4gyugM4dfgjyr4EzD3SJbQq91L&gclid=Cj0KCQiA2rTYBhDKARIsAG12Uak2lcLjFCjmV1sXcrIOZsBnMTLw21K9BP7EelRSC1TyFQSI7IaqkwUaAs42EALw_wcB" },
      { label: "As 5 principais ferramentas de acessibilidade para websites", url: "https://www.pertodigital.com.br/blog/as-5-principais-ferramentas-de-acessibilidade-para-websites" },
    ],
  },
  "dark-patterns": {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo9.mp4`,
    materials: [
      { label: "Deceptive Design (antigo Dark Patterns) — Harry Brignull", url: "https://www.deceptive.design/" },
    ],
  },
  "construindo-uma-interface": {
    videoUrl: `${import.meta.env.BASE_URL}videos/modulo10.mp4`,
    materials: [
      { label: "W3C WAI — Tutorial de formulários acessíveis", url: "https://www.w3.org/WAI/tutorials/forms/" },
      { label: "MDN — Elemento <label>", url: "https://developer.mozilla.org/pt-BR/docs/Web/HTML/Element/label" },
    ]
  },
};

export const getMedia = (slug: string): ModuleMedia => MEDIA[slug] ?? {};
