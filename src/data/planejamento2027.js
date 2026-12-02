// Conteúdo da aba "Planejamento 2027" (esboço enviado pela Bianca em 02/12/2026).
// Valores financeiros ainda não informados: ficam como "a definir" até a Bianca enviar.

export const AVALIACAO_2026 = [
  { area: "Alinhamento com a DIM", avaliacao: "bom" },
  { area: "Compliance", avaliacao: "bom" },
  { area: "Institucional", avaliacao: "atencao" },
  { area: "Financeiro", avaliacao: "atencao" },
  { area: "Novos Negócios e Projetos Estratégicos", avaliacao: "" },
];

// Fontes de receita de 2026 (valores a definir)
export const RECEITAS_2026 = [
  { grupo: "Missões", itens: ["India Tech", "India Health", "Missão AVA", "Missão Presidencial"] },
  { grupo: "Patrocínios", itens: ["Alexander Advogados", "Bioceltics"] },
];

export const CENARIOS_2027 = [
  { id: "realista", nome: "Realista" },
  { id: "neutro", nome: "Neutro" },
  { id: "otimista", nome: "Otimista" },
];

// Possíveis associados para 2027. "empresaPlataforma" liga ao negócio em NEGOCIOS_HUBSPOT, quando houver.
export const POSSIVEIS_ASSOCIADOS = [
  { nome: "Zoho", empresaPlataforma: "Zoho" },
  { nome: "Nanofeed", empresaPlataforma: "Nano Feed" },
];

export const EVENTOS_ORGANIZADOS_2026 = [
  { nome: "FNI RS (Fazendo Negócios com a Índia)", detalhe: "" },
  { nome: "FNI SC (Fazendo Negócios com a Índia)", detalhe: "" },
  { nome: "Anuska Shankar", detalhe: "PR, RS e SP, via Lei Rouanet" },
  { nome: "Webinar com Martha Becker", detalhe: "" },
  { nome: "Jornada do Compliance", detalhe: "" },
  { nome: "Happy Hour C-DAC", detalhe: "" },
];

export const EVENTOS_PARTICIPACAO_2026 = [
  { nome: "Roadshow FIEP", data: "23/02 a 27/02" },
  { nome: "Expo Ingá, Maringá", data: "12/05" },
  { nome: "Expo + Indústria FIEP", data: "26/08" },
  { nome: "Café das Nações (mensal)", data: "21/10" },
  { nome: "Café das Nações, Maringá (Inova Week)", data: "21/10" },
  { nome: "Simulação da ONU, Instituto de Relações Internacionais do Paraná (IRIP)", data: "" },
  { nome: "Smart Cities", data: "" },
];

export const MISSOES_2026 = [
  { nome: "Missão Presidencial", detalhe: "Anderson (SICOS)" },
  { nome: "Missão Prospectiva AVA", detalhe: "" },
  { nome: "India Tech", detalhe: "1 delegado (sócio do Alexander Advogados)" },
  { nome: "India Health", detalhe: "" },
];

// Projetos 2027-2028. responsavel: "bianca" | "gustavo" | "ambos" | "" (a definir)
export const PROJETOS_2027_2028 = [
  { nome: "India Tech", tipo: "Missão", periodo: "", responsavel: "" },
  { nome: "India Health 2", tipo: "Missão", periodo: "", responsavel: "" },
  { nome: "South Summit RS", tipo: "Evento", periodo: "2027 e 2028", responsavel: "" },
  { nome: "Missão de SC para a Índia", tipo: "Missão", periodo: "", responsavel: "" },
  { nome: "Webinar ApexBrasil Índia e FIEP", tipo: "Webinar", periodo: "", responsavel: "" },
  { nome: "Evento em Chapecó com Andersen Ballão", tipo: "Evento", periodo: "", responsavel: "" },
  { nome: "Webinar WEG", tipo: "Webinar", periodo: "", responsavel: "" },
];
