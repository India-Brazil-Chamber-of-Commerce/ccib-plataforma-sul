import fotoAnoushkaShow from "../assets/planejamento/anoushka-shankar-show.webp";
import fotoFniRs from "../assets/planejamento/fni-rs.webp";
import fotoHappyHourCdac from "../assets/planejamento/happy-hour-cdac.webp";
import fotoMarthaBecker from "../assets/planejamento/webinar-martha-becker.webp";
import fotoJornadaCompliance from "../assets/planejamento/jornada-compliance.png";
import fotoFniSc from "../assets/planejamento/fni-sc.webp";
import fotoRoadshowFiep from "../assets/planejamento/roadshow-fiep.webp";
import fotoSmartCities from "../assets/planejamento/smart-cities.webp";
import fotoSimulacaoOnu from "../assets/planejamento/simulacao-onu-irip.webp";
import fotoExpoInga from "../assets/planejamento/expo-inga.webp";
import fotoExpoIndustria from "../assets/planejamento/expo-industria-fiep.webp";
import fotoCafeNacoes from "../assets/planejamento/cafe-das-nacoes.webp";
import fotoCafeNacoesMaringa from "../assets/planejamento/cafe-das-nacoes-maringa.webp";
import fotoSaoJose from "../assets/planejamento/sao-jose-das-nacoes.webp";

// Conteúdo da aba "Planejamento 2027" (esboço enviado pela Bianca em 02/12/2026).
// Valores financeiros ainda não informados: ficam como "a definir" até a Bianca enviar.

// Áreas acompanhadas em 2026 (exibidas só pelo nome, a pedido da Bianca)
export const AREAS_2026 = [
  "Alinhamento com a DIM",
  "Compliance",
  "Institucional",
  "Financeiro",
  "Novos Negócios e Projetos Estratégicos",
  "Marketing",
];

// Fontes de receita de 2026 (valores a definir)
export const RECEITAS_2026 = [
  { grupo: "Patrocínios", itens: ["Alexander Advogados", "Bioceltics"] },
];

export const CENARIOS_2027 = [
  { id: "realista", nome: "Realista" },
  { id: "neutro", nome: "Neutro" },
  { id: "otimista", nome: "Otimista" },
];

// Possíveis associados para 2027. "empresaPlataforma" liga ao negócio em NEGOCIOS_HUBSPOT, quando houver.
// "valor": valor informado pela Bianca (tabela de impacto no faturamento, 07/12/2026); tem prioridade sobre o valor do HubSpot.
export const POSSIVEIS_ASSOCIADOS = [
  { nome: "Zoho", empresaPlataforma: "Zoho", valor: "R$ 13.750" },
  { nome: "Nanofeed", empresaPlataforma: "Nano Feed", valor: "R$ 23.000" },
];

export const EVENTOS_ORGANIZADOS_2026 = [
  // foto: registro do evento; ajuste "contain" mostra a arte inteira (cartazes), "cover" preenche o espaço (fotos)
  { nome: "Anoushka Shankar", detalhe: "PR, RS e SP, via Lei Rouanet", data: "21/03", foto: fotoAnoushkaShow, ajuste: "cover", posicao: "center 62%" },
  { nome: "FNI RS (Fazendo Negócios com a Índia)", detalhe: "Porto Alegre", data: "20/05", foto: fotoFniRs, ajuste: "cover", posicao: "center 45%" },
  { nome: "Happy Hour C-DAC", detalhe: "Curitiba", data: "16/06", foto: fotoHappyHourCdac, ajuste: "cover", posicao: "center 35%" },
  { nome: "Webinar com Martha Becker", detalhe: "Gestão de Crises: Crise não tem Hora", data: "01/09", foto: fotoMarthaBecker, ajuste: "contain" },
  { nome: "Jornada do Compliance", detalhe: "Ética na Era da Inteligência Artificial", data: "28/10", foto: fotoJornadaCompliance, ajuste: "contain" },
  { nome: "FNI SC (Fazendo Negócios com a Índia)", detalhe: "Florianópolis", data: "12/11", foto: fotoFniSc, ajuste: "cover", posicao: "center 50%" },
];

export const EVENTOS_PARTICIPACAO_2026 = [
  { nome: "Roadshow FIEP", detalhe: "Paraná", data: "23/02 a 27/02", foto: fotoRoadshowFiep, posicao: "center 70%" },
  { nome: "Smart Cities", detalhe: "Curitiba", data: "25/03", foto: fotoSmartCities, posicao: "center 55%" },
  { nome: "Simulação da ONU, Instituto de Relações Internacionais do Paraná (IRIP)", detalhe: "", data: "09/05", foto: fotoSimulacaoOnu, posicao: "center 60%" },
  { nome: "Expo Ingá, Maringá", detalhe: "", data: "12/05", foto: fotoExpoInga, posicao: "center 40%" },
  { nome: "Expo + Indústria FIEP", detalhe: "", data: "26/08", foto: fotoExpoIndustria, posicao: "center 30%" },
  { nome: "Café das Nações (mensal)", detalhe: "", data: "21/10", foto: fotoCafeNacoes, posicao: "center 55%" },
  { nome: "Café das Nações, Maringá (Inova Week)", detalhe: "", data: "21/10", foto: fotoCafeNacoesMaringa, posicao: "center 50%" },
  { nome: "São José das Nações", detalhe: "ACIAP São José dos Pinhais", data: "26/10", foto: fotoSaoJose, posicao: "center 45%" },
];

export const MISSOES_2026 = [
  { nome: "Missão Presidencial", detalhe: "Anderson (SICOS)", data: "" },
  { nome: "Missão Prospectiva AVA", detalhe: "", data: "" },
  { nome: "India Tech", detalhe: "1 delegado (sócio do Alexander Advogados)", data: "" },
  { nome: "India Health", detalhe: "", data: "07/10 a 11/10" },
];

// Projetos 2027-2028. responsavel: "bianca" | "gustavo" | "ambos" | "" (a definir)
export const PROJETOS_2027_2028 = [
  { nome: "Webinar ApexBrasil Índia e FIEP", tipo: "Webinar", periodo: "Fev/2027", responsavel: "" },
  { nome: "India Tech", tipo: "Missão", periodo: "20 a 27/03/2027", responsavel: "" },
  { nome: "South Summit RS", tipo: "Evento", periodo: "14 a 16/04/2027 e 2028", responsavel: "" },
  { nome: "Evento em Chapecó com Andersen Ballão", tipo: "Evento", periodo: "Mai/2027", responsavel: "" },
  { nome: "Webinar WEG", tipo: "Webinar", periodo: "Jun/2027", responsavel: "" },
  { nome: "India Health 2", tipo: "Missão", periodo: "", responsavel: "" },
  { nome: "Missão de SC para a Índia", tipo: "Missão", periodo: "", responsavel: "" },
];

// Calendário 2027 (mês 1 a 12). tipo: "missao" | "evento" | "webinar" | "participacao"
export const CALENDARIO_2027 = [
  // Janeiro (definido com a Bianca em 17/12/2026)
  { mes: 1, nome: "Missão United Carbon Solutions (UCS)", tipo: "missao", dias: "4 a 11" },
  { mes: 1, nome: "Ida a Santa Catarina (Florianópolis)", tipo: "agenda", dias: "11 a 15" },
  { mes: 1, nome: "Chegada do Anmol (São Paulo)", tipo: "agenda", dias: "17" },
  { mes: 1, nome: "Dia da República da Índia", tipo: "data", dias: "26" },
  { mes: 1, nome: "Chegada do Anmol (Curitiba)", tipo: "agenda", dias: "26" },
  { mes: 2, nome: "Bharat Mobility Global Expo", tipo: "participacao", dias: "4 a 9" },
  { mes: 2, nome: "Missão Maxiplast (Índia)", tipo: "missao", dias: "18 a 26" },
  { mes: 2, nome: "Carnaval", tipo: "data", dias: "6 a 9" },
  { mes: 3, nome: "Missão LIDE à Índia", tipo: "missao", dias: "6 a 14" },
  { mes: 4, nome: "Expogrande (Campo Grande/MS)", tipo: "participacao", dias: "1º a 11" },
  { mes: 4, nome: "Brazil Superfoods Summit 2027 (Cuiabá/MT)", tipo: "participacao", dias: "7 e 8" },
  { mes: 4, nome: "Missão SC à Índia, com a inauguração da planta da Nidec", tipo: "missao", dias: "25/04 a 02/05" },
  { mes: 5, nome: "Feira Hospitalar", tipo: "participacao", dias: "18 a 21" },
  { mes: 6, nome: "4th Brazil Lithium & Critical Minerals Summit 2027", tipo: "participacao", dias: "10" },
  { mes: 6, nome: "FNI BH (Fazendo Negócios com a Índia)", tipo: "evento", dias: "11" },
  { mes: 8, nome: "Missão India Health", tipo: "missao", dias: "" },
  { mes: 10, nome: "FNI Foz do Iguaçu (Fazendo Negócios com a Índia)", tipo: "evento", dias: "" },
  { mes: 2, nome: "Webinar ApexBrasil Índia e FIEP", tipo: "webinar", dias: "" },
  { mes: 3, nome: "Smart Cities Curitiba", tipo: "participacao", dias: "17 a 19" },
  { mes: 3, nome: "India Tech", tipo: "missao", dias: "20 a 27" },
  { mes: 4, nome: "South Summit Porto Alegre", tipo: "evento", dias: "14 a 16" },
  { mes: 5, nome: "Evento em Chapecó com Andersen Ballão", tipo: "evento", dias: "" },
  { mes: 6, nome: "Webinar WEG", tipo: "webinar", dias: "" },
  { mes: 8, nome: "IPHEX", tipo: "participacao", dias: "19 a 21" },
];

// Metas Gerais 2026 (slide enviado pela Bianca em 02/12/2026).
// resultado: texto exibido; situacao: "superada" (concluída com sucesso, acima da meta) | "atingida" | "andamento" | "nao" | "confirmar".
// A meta de associados é calculada na hora, a partir das empresas com status "Ativo" na plataforma.
export const METAS_2026 = [
  {
    id: "faturamento",
    meta: "Faturamento total",
    kpi: "R$ 437.473 (realista) · R$ 628.246 (otimista)",
    demanda: "Suporte à DIM na manutenção de associados e a Novos Negócios nas negociações de tabela de valores para novos associados; apoio à construção de missões.",
    prazo: "Dez/26",
    responsavel: "Gustavo / Silvia",
    resultado: "R$ 375.120 faturados em 2026 (planilha de Análise Financeira). Associações: R$ 285,6 mil · Serviços: R$ 89,5 mil (quase o triplo de 2025).",
    alvoTexto: "R$ 437 mil",
    alvoNota: "realista (otimista: R$ 628 mil)",
    realizadoTexto: "R$ 375 mil",
    realizadoNota: "faturados em 2026",
    pct: 86,
    faltaTexto: "Faltaram R$ 62,4 mil para a meta realista",
    situacao: "parcial",
  },
  {
    id: "associados",
    meta: "Nº de associados",
    kpi: "24 associados",
    alvo: 24,
    unidade: "associados",
    demanda: "Suporte nas conexões Índia e Brasil para aproximação de empresas (Escritório Índia, Novos Negócios, CEO), gerando maior valor agregado.",
    prazo: "Dez/26",
    responsavel: "Gustavo",
  },
  {
    id: "eventos",
    meta: "Eventos para associados e prospects (presenciais e virtuais)",
    kpi: "4 eventos: 2 FNIs, 1 Road Show e 1 evento conjunto",
    demanda: "Presença de associados com conexões com a Índia e de parceiros institucionais nos eventos, para atrair prospects e captar recursos. Webinars setoriais organizados com a DIM.",
    prazo: "Nov/26",
    responsavel: "Gustavo / Silvia",
    resultado: "2 FNIs (RS e SC), Roadshow FIEP e mais 4 eventos organizados (Anoushka Shankar, Happy Hour C-DAC, Webinar Martha Becker e Jornada do Compliance)",
    alvo: 4,
    realizado: 7,
    unidade: "eventos",
    situacao: "superada",
  },
  {
    id: "missoes",
    meta: "Organização ou participação em missões",
    kpi: "3 missões",
    demanda: "Suporte do setor de Novos Negócios na organização das missões e na validação dos custos a serem cobrados.",
    prazo: "Nov/26",
    responsavel: "Gustavo / Silvia",
    resultado: "4 missões: Missão Presidencial, Missão Prospectiva AVA, India Tech e India Health",
    alvo: 3,
    realizado: 4,
    unidade: "missões",
    situacao: "superada",
  },
];

// Análise Financeira 2026 - Regional Sul (planilha enviada pela Bianca em 07/12/2026). Valores em R$.
export const FINANCEIRO_2026 = {
  mensal: [
    { mes: "Jan", faturamento: 25464.57, repasse: 6639.37 },
    { mes: "Fev", faturamento: 41184.57, repasse: 9382.51 },
    { mes: "Mar", faturamento: 39206.26, repasse: 10761.88 },
    { mes: "Abr", faturamento: 31279.27, repasse: 8383.78 },
    { mes: "Mai", faturamento: 17101.72, repasse: 4130.52 },
    { mes: "Jun", faturamento: 32260.5, repasse: 5183.75 },
    { mes: "Jul", faturamento: 20612.5, repasse: 5183.75 },
    { mes: "Ago", faturamento: 27864.5, repasse: 12435.75 },
    { mes: "Set", faturamento: 23321.76, repasse: 6538.59 },
    { mes: "Out", faturamento: 28809.09, repasse: 6755.26 },
    { mes: "Nov", faturamento: 48645.63, repasse: 16324.63 },
    { mes: "Dez", faturamento: 39370.04, repasse: 18329.54 },
  ],
  total: 375120.41,
  totalRepasse: 110049.33,
  trimestres: [105855.4, 80641.49, 71798.76, 116824.76],
  comparativo: {
    2025: { associacoes: 378928, servicos: 30408, total: 409336 },
    2026: { associacoes: 285640.92, servicos: 89479.48, total: 375120.4 },
  },
  estados: [
    { uf: "PR", nome: "Paraná", v2025: 215595.47, v2026: 194968.8 },
    { uf: "SC", nome: "Santa Catarina", v2025: 137183.53, v2026: 112753.13 },
    { uf: "RS", nome: "Rio Grande do Sul", v2025: 56557.14, v2026: 67398.47 },
  ],
  recorrentes: 161321.56,
  naoRecorrentes: 213798.85,
  // Composição das receitas (associações + serviços; serviços = missões + serviços em geral + patrocínios)
  repasseAssociacoes: 69156.25,
  repasseServicos: 40893.08,
  missoes: [
    { nome: "Missão Presidencial (Anthony, SC)", valor: 15720, repasse: 2743.14 },
    { nome: "AVA (missão prospectiva)", valor: 23970.76, repasse: 2937.96 },
    { nome: "India Tech", valor: 4758.48, repasse: 1427.54 },
    { nome: "India Health", valor: 7252, repasse: 7252 },
  ],
  servicosGerais: [
    { nome: "Construfit (parecer)", valor: 1554, repasse: 466.2 },
    { nome: "Grupo Potencial (add-on)", valor: 11648, repasse: 3494.4 },
  ],
  patrocinios: [
    { nome: "Alexander Advogados (FNI SC)", valor: 24576.74, repasse: 22571.83 },
  ],
  despesasFixas: [{ nome: "Contabilidade", valor: 11050 }],
  despesasEventos: [
    { nome: "India Health", valor: 24713.06 },
    { nome: "FNI SC", valor: 8548.07 },
    { nome: "FNI POA", valor: 7190.46 },
    { nome: "Show Anoushka POA", valor: 2778.58 },
    { nome: "Evento pós-FNI", valor: 2715.5 },
    { nome: "Roadshow FIEP", valor: 2282.55 },
    { nome: "ExpoIngá", valor: 1431.57 },
    { nome: "Inova Week Maringá", valor: 1349.43 },
    { nome: "Despesas diversas", valor: 424.08 },
  ],
  totalDespesas: 62483.3,
};

// Resultados de 2025 (slides do balanço 2025 enviados pela Bianca em 07/12/2026).
// Só entram aqui os indicadores que têm equivalente em 2026 na plataforma.
export const RESULTADOS_2025 = {
  faturamento: 409336.14,
  acimaDoPlanejado: 0.0682, // "Total de Receitas: R$ 409.336,14 (+6,82%)" no slide de KPIs 2025
  servicosAbaixoDoPlanejado: -0.722, // serviços realizados x planejados em 2025
  eventos: 14, // 2 Encontros de Associados da Regional Sul, BRG, eventos setoriais, FIEP e feiras
  eventosDetalhe: "2 Encontros de Associados, BRG, eventos setoriais, FIEP e feiras",
  saidas: ["Carob House", "Gaiah", "CAC Papéis", "Sipal"],
  novasAssociacoes: ["Potencial", "Guararapes", "Greentex", "Alexander", "Nutrimental", "ABA", "Suvalan", "Embraco", "Gaiah", "GS2"],
};

// O que trouxe maior impacto no faturamento e novas entradas que podem compensar (tabela enviada pela Bianca em 07/12/2026). Valores em R$.
export const IMPACTO_FATURAMENTO = {
  perdas: [
    { nome: "Guararapes", valor: 40869.69, status: "nao_renovou" },
    { nome: "Potencial", valor: 26315.16, status: "em_renovacao" },
    { nome: "Nutrimental", valor: 22954.88, status: "nao_renovou" },
    { nome: "Greentex", valor: 22362.19, status: "nao_renovou" },
  ],
  entradas: [
    { nome: "Nanofeed", valor: 23000, status: "negociando" },
    { nome: "Zoho", valor: 13750, status: "negociando" },
  ],
};

// Cenários financeiros 2027 (enviados pela Bianca em 14/12/2026). Faturamento sem considerar repasses. Valores em R$, missões em USD.
// Ordem fixa: Realista, Neutro, Otimista.
export const CENARIOS_FINANCEIROS_2027 = {
  cambio: 5.45, // R$ por dólar
  // Totais consolidados informados pela Bianca (confirmados em 14/12/2026); a parcela de missões em R$ é total menos subtotal.
  // 14/12/2026: Metal Carbon Hub retirada a pedido da Bianca (Neutro -R$ 11.500; Otimista -R$ 23.000).
  totais: [372778, 456929, 544224],
  precoMissaoUsd: 1300, // por pessoa
  cenarios: [
    { id: "realista", nome: "Realista", saidas: 0.2 },
    { id: "neutro", nome: "Neutro", saidas: 0.12 },
    { id: "otimista", nome: "Otimista", saidas: 0.05 },
  ],
  // grupo "assoc" = associações; "serv" = patrocínios e serviços (mesma divisão do histórico 2025 e 2026)
  componentes: [
    { nome: "Base de associações 2026, descontando saídas (20% / 12% / 5%)", grupo: "assoc", valores: [228513, 251364, 271359] },
    { nome: "Renovação Potencial", grupo: "assoc", valores: [26315, 26315, 26315] },
    { nome: "Zoho + Nano Feed", grupo: "assoc", valores: [36750, 36750, 36750] },
    { nome: "Demais negociações", grupo: "assoc", valores: [11500, 23000, 34500] },
    { nome: "Novas associações fora do pipeline", grupo: "assoc", valores: [0, 11500, 23000] },
    { nome: "Patrocínios e serviços", grupo: "serv", valores: [20000, 37000, 60000] },
  ],
  missoes: [
    { nome: "Gov SC / NIDEC (abril)", pessoas: [4, 5, 6] },
    { nome: "India Soft", pessoas: [1, 2, 3] },
    { nome: "IPHEX / India Health", pessoas: [2, 3, 4] },
  ],
  premissas: [
    "Câmbio de referência: R$ 5,45 por dólar.",
    "Missões cobradas em dólar: USD 1.300 por pessoa.",
    "Número de associados mantido, com reposição das saídas por novas associações.",
    "Faturamento sem considerar repasses.",
  ],
  mensagens: [
    { cenario: "neutro", texto: "O crescimento do cenário Neutro vem de negócios já encaminhados: Potencial, Zoho e Nano Feed somam {encaminhados}." },
    { cenario: "realista", texto: "O cenário Realista mantém o faturamento de 2026, mesmo com saída de 20% da base e sem associações de ticket alto." },
    { cenario: "otimista", texto: "O cenário Otimista depende de fechar novas associações e de patrocínios para os eventos de 2027." },
  ],
  potencialAdicional: "Piloto Intelltech (modelo por performance), ainda sem valor.",
};

// Ata da reunião com o Fernando (anotações manuscritas enviadas pela Bianca em 17/12/2026).
// tipo: "acao" (fazer), "acompanhar" (monitorar) ou "avaliar" (estudar). obj2027: já previsto nos Objetivos 2027 ou no Calendário 2027.
export const ATA_REUNIAO_FERNANDO = {
  titulo: "Reunião com o Fernando",
  registro: "17/12/2026",
  fonte: "Anotações manuscritas da Bianca Guimarães",
  temas: [
    {
      id: "associados", titulo: "Associados e receita", cor: "#2F6FB0",
      itens: [
        { titulo: "Segurar a Potencial", tipo: "acao", detalhe: "Prioridade na renovação do Grupo Potencial." },
        { titulo: "Número ideal de associados", tipo: "avaliar", detalhe: "Definir qual é o número ideal de associados e quanto da receita a associação precisa representar." },
        { titulo: "Percentual de repasses", tipo: "acompanhar", detalhe: "Acompanhar se o Leo vai apresentar a transição no percentual de repasses." },
      ],
    },
    {
      id: "empresas", titulo: "Empresas e projetos prioritários", cor: "#0E7C3A",
      itens: [
        { titulo: "Intelltech: grande foco de 2027", tipo: "acao", detalhe: "Projeto piloto do novo modelo de negócio baseado em performance.", obj2027: true },
        { titulo: "Intelbras", tipo: "acao", detalhe: "Convidar para alguma feira na Índia, com foco em energia verde." },
        { titulo: "United Carbon Solutions (UCS)", tipo: "acao", detalhe: "Avisar a empresa." },
        { titulo: "K-Hospitality", tipo: "avaliar", detalhe: "Entender melhor a empresa." },
      ],
    },
    {
      id: "eventos", titulo: "Eventos 2027", cor: "#B8752E",
      itens: [
        { titulo: "Evento em Foz do Iguaçu", tipo: "avaliar", detalhe: "Ligado ao COSUD. Pensar nos setores de turismo, educação e portos." },
        { titulo: "Evento em Chapecó", tipo: "acao", detalhe: "Com Andersen Ballão.", obj2027: true },
        { titulo: "Evento no Vale do Itajaí", tipo: "acao", detalhe: "", obj2027: true },
        { titulo: "FNI MG: Minerais Críticos", tipo: "avaliar", detalhe: "Fazendo Negócios com a Índia em Minas Gerais, com o tema minerais críticos." },
        { titulo: "Carnaval", tipo: "acao", detalhe: "Ver e começar a vender." },
      ],
    },
    {
      id: "missoes", titulo: "Missões e feiras", cor: "#7A5CC2",
      itens: [
        { titulo: "Missão SC", tipo: "acao", detalhe: "Missão do Governo de Santa Catarina.", obj2027: true },
        { titulo: "India Tech", tipo: "avaliar", detalhe: "Ver.", obj2027: true },
        { titulo: "Feira Bharat Mobility (fevereiro)", tipo: "avaliar", detalhe: "Ver onde vai ser. SSA: ver associação. Protork: tentar novamente." },
        { titulo: "Hospitalar / FCE Pharma", tipo: "avaliar", detalhe: "" },
        { titulo: "Hospitalar e Pharmexcil", tipo: "avaliar", detalhe: "Organização de pavilhões." },
        { titulo: "Visita ao Hospital Português", tipo: "acao", detalhe: "Nelson e uma pessoa da Regional Sul." },
      ],
    },
    {
      id: "inteligencia", titulo: "Inteligência e capacitação", cor: "#0B2545",
      itens: [
        { titulo: "80 anos de relações bilaterais", tipo: "acompanhar", detalhe: "Lembrar da data." },
        { titulo: "Relatório MDIC", tipo: "acao", detalhe: "" },
        { titulo: "Empresas que exportam para a Índia", tipo: "acompanhar", detalhe: "Saber quantas empresas exportam hoje para a Índia e acompanhar esse indicador. Tema de conteúdo: como exportar para a Índia." },
        { titulo: "Sebrae", tipo: "avaliar", detalhe: "Palestras via Sebrae." },
        { titulo: "PEIEX", tipo: "avaliar", detalhe: "Certificação da ApexBrasil." },
      ],
    },
    {
      id: "agenda", titulo: "Agenda", cor: "#566175",
      itens: [
        { titulo: "Adriana, da Moore", tipo: "acao", detalhe: "Agendar reunião com a contadora." },
      ],
    },
  ],
};
