import { TEXTO_PADRAO as TEXTO_CERTIFICADO_PADRAO } from "../lib/certificado.js";
// Dados iniciais, usados só na primeira vez que a plataforma abre (quando ainda não há nada salvo).
// Depois disso, valem as edições feitas na própria plataforma.

let seq = 0;
const id = (prefixo) => `${prefixo}-seed-${++seq}`;

export const SEED_ACOES = [
  { id: id("a"), titulo: "Finalização do Código de Ética", detalhe: "", feito: true },
  { id: id("a"), titulo: "Evento Martha Becker", detalhe: "", feito: true },
  { id: id("a"), titulo: "Onboarding Gabriela", detalhe: "", feito: true },
  { id: id("a"), titulo: "Revisão de processos de due diligence de integridade", detalhe: "", feito: true },
  { id: id("a"), titulo: "Código de Ética com características indianas", detalhe: "Fase de captação", feito: false },
  { id: id("a"), titulo: "Jornada de Compliance", detalhe: "Novembro", feito: false },
  { id: id("a"), titulo: "Finalização e organização da plataforma de compliance", detalhe: "", feito: false },
];

export const SEED_INDICADORES = [
  { id: "parceiro", label: "Parceiro", valor: "SG Compliance", nota: "canal de denúncias" },
];

const DOC = (arquivo) => `/documentos/${arquivo}`;

export const SEED_POLITICAS = [
  { id: id("p"), documento: "Carta do Presidente", categoria: "Institucional", versao: "—", revisao: "2024-05-10", status: "Vigente", arquivo: DOC("Carta_do_Presidente_CCIB.pdf") },
  { id: id("p"), documento: "Código de Conduta Ética", categoria: "Ética e conduta", versao: "v01", revisao: "2024-05-21", status: "Vigente", arquivo: DOC("Codigo_de_Conduta_Etica_CCIB.pdf") },
  { id: id("p"), documento: "Política de Due Diligence de Integridade", categoria: "Terceiros", versao: "v01", revisao: "2024-05-27", status: "Vigente", arquivo: DOC("Politica_Due_Diligence_Integridade_CCIB.pdf") },
  { id: id("p"), documento: "Política de Relacionamento com Agentes Públicos", categoria: "Governança", versao: "v02", revisao: "2024-08-01", status: "Vigente", arquivo: DOC("Politica_Relacionamento_Agentes_Publicos_CCIB.pdf") },
  { id: id("p"), documento: "Política de Gestão de Conflito de Interesses", categoria: "Governança", versao: "v01", revisao: "2024-09-19", status: "Vigente", arquivo: DOC("Politica_Conflito_de_Interesses_CCIB.pdf") },
  { id: id("p"), documento: "Política de Brindes, Presentes e Entretenimento", categoria: "Conduta comercial", versao: "v01", revisao: "2024-08-20", status: "Vigente", arquivo: DOC("Politica_Brindes_Presentes_Entretenimento_CCIB.pdf") },
];

export const MODELO_ATA_TREINAMENTO = DOC("Modelo_Ata_Treinamento_Compliance_CCIB.docx");

export const SEED_TREINAMENTOS_ANUAIS = [
  { id: "anual-2025", ano: "2025", status: "Concluído", nota: "todos os colaboradores" },
  { id: "anual-2026", ano: "2026", status: "Concluído", nota: "Jornada do Compliance, 28/10/2026" },
];

export const SEED_TREINAMENTOS_PENDENTES = [];

export const SEED_TREINAMENTOS = [
  { id: id("t"), data: "2026-07-13", treinamento: "Onboarding CCIB", participantes: "Isabella Cavalcante", duracao: "40 min", observacoes: "" },
  { id: id("t"), data: "2026-09-22", treinamento: "Onboarding CCIB", participantes: "Gabriela Amud", duracao: "40 min", observacoes: "" },
];

export const SEED_EVENTOS_FUTUROS = [
  { id: id("ef"), evento: "Jornada do Compliance", tipo: "Jornada/Semana de compliance", data: "Novembro/2026", local: "", status: "Previsto", convite: "" },
];

export const SEED_EVENTOS_PASSADOS = [
  { id: id("ep"), data: "2025", evento: "Compliance Week", local: "Online", participantes: "", resultado: "" },
  { id: id("ep"), data: "01/09/2026", evento: "Webinar Crise não Marca Hora - Martha Becker", local: "Pelo Teams", participantes: "", resultado: "Concluído" },
];

export const PACTO_GLOBAL = [
  {
    id: "agro",
    icone: "🌾",
    nome: "Agronegócio",
    participantes: "Gustavo, Luana, Isabella",
    textos: [
      "Fomenta relações comerciais responsáveis entre empresas brasileiras e indianas do setor agropecuário, apoiando missões e parcerias (como a Agroleite) alinhadas a práticas sustentáveis de produção, rastreabilidade e comércio justo.",
      "Eixos de atuação: due diligence de parceiros do agronegócio, incentivo a certificações de origem e sustentabilidade, e intermediação de negócios entre cooperativas, produtores e instituições dos dois países.",
    ],
  },
  {
    id: "anticorrupcao",
    icone: "⚖️",
    nome: "Anticorrupção",
    participantes: "Bianca, Bernardo, Leonardo",
    textos: [
      "Reforça o 10º princípio do Pacto Global: combate à corrupção em todas as suas formas, incluindo extorsão e propina. Alinha-se à Política Anticorrupção, à Política de Due Diligence de Integridade e à Política de Relacionamento com Agentes Públicos da CCIB.",
      "Eixos de atuação: due diligence de terceiros, treinamento anual de integridade, registro de reuniões com agentes públicos e canal de denúncias independente.",
    ],
  },
  {
    id: "direitos",
    icone: "🤝",
    nome: "Direitos Humanos",
    participantes: "Gabriel, Gabriela, Pedro",
    textos: [
      "Sustenta os princípios 1 e 2 do Pacto Global: apoiar e respeitar a proteção dos direitos humanos reconhecidos internacionalmente, e assegurar que a CCIB não seja cúmplice de abusos. Cobre também os princípios 3 a 6, referentes à liberdade de associação e eliminação de trabalho forçado, infantil e discriminação.",
      "Eixos de atuação: repúdio a preconceito e discriminação, promoção de oportunidades iguais e diretrizes de conduta ética previstas no Código de Conduta da CCIB.",
    ],
  },
  {
    id: "ambiente",
    icone: "🌍",
    nome: "Meio Ambiente",
    participantes: "Endryo, Fernanda",
    textos: [
      "Reflete os princípios 7 a 9 do Pacto Global: apoiar uma abordagem preventiva aos desafios ambientais, promover iniciativas que ampliem a responsabilidade ambiental e incentivar o desenvolvimento e a difusão de tecnologias ambientalmente responsáveis.",
      "Eixos de atuação: incentivo a parcerias com menor impacto ambiental, atenção a critérios de sustentabilidade em missões comerciais e apoio a iniciativas indo-brasileiras de tecnologia limpa.",
    ],
  },
];

export const FAQ = [
  {
    pergunta: "Posso aceitar um convite de viagem de um associado?",
    resposta: "Depende do valor e do propósito. Registre no módulo de Brindes e Hospitalidades antes de aceitar e aguarde a aprovação da liderança.",
  },
  {
    pergunta: "Como declaro um possível conflito de interesse?",
    resposta: "Utilize o módulo Conflitos de Interesse e preencha a declaração com o máximo de detalhes. A análise é feita pela liderança da Câmara.",
  },
  {
    pergunta: "Uma empresa candidata a associada tem um processo judicial. O que fazer?",
    resposta: "Antes de prosseguir com a associação, informe a área de compliance da Câmara, detalhando o processo identificado.",
  },
];

// Valor inicial de cada chave de armazenamento (ver STORAGE em constants.js)
export const SEEDS = {
  acoes: SEED_ACOES,
  indicadores: SEED_INDICADORES,
  politicas: SEED_POLITICAS,
  treinamentosAnuais: SEED_TREINAMENTOS_ANUAIS,
  treinamentosPendentes: SEED_TREINAMENTOS_PENDENTES,
  treinamentos: SEED_TREINAMENTOS,
  conflitos: [],
  brindes: [],
  agentes: [],
  eventos: undefined, // montado a partir do formato antigo (ver migrarEventos)
  eventosFuturos: SEED_EVENTOS_FUTUROS,
  eventosPassados: SEED_EVENTOS_PASSADOS,
  duvidas: [],
  ajustes: [],
  projetos: [
    {
      id: "pj-seed-codigo-etica-india",
      nome: "Código de Ética com características indianas",
      descricao: "",
      status: "Em planejamento",
      prioridade: "Média",
      responsavel: "",
      inicio: "",
      prazo: "",
      etapaAtual: "Fase de captação",
      tarefas: [],
      notas: "",
    },
  ],
};

// Convites colocados pela equipe técnica: aplicados uma única vez por evento (campo conviteAplicado),
// então quem trocar ou remover a imagem na plataforma não é sobrescrito depois.
// A chave é um trecho do nome do evento, sem diferenciar maiúsculas.
export const CONVITES_EVENTOS = {
  "jornada do compliance": "/eventos/jornada-do-compliance-2026.png",
  "martha becker": "/eventos/webinar-crise-nao-marca-hora-martha-becker.webp",
  "compliance week": "/eventos/compliance-week-2025.png",
};

export function aplicarConvites(eventos) {
  let mudou = false;
  const lista = eventos.map((e) => {
    const nome = (e.evento || "").toLowerCase();
    const trecho = Object.keys(CONVITES_EVENTOS).find((k) => nome.includes(k));
    if (!trecho || e.conviteAplicado === CONVITES_EVENTOS[trecho]) return e;
    mudou = true;
    return { ...e, convite: CONVITES_EVENTOS[trecho], conviteAplicado: CONVITES_EVENTOS[trecho] };
  });
  return { lista, mudou };
}

// Ajustes no modelo de certificado pedidos à equipe técnica. Cada ajuste tem um id e é aplicado
// uma única vez por evento (campo certificadoAjuste); depois disso valem as edições feitas na plataforma.
export const AJUSTES_CERTIFICADO = {
  "jornada do compliance": [
    {
      id: "2026-10-30-nome-data-carga",
      campos: {
        nomeEvento: "Jornada do Compliance 2026: Ética na era da Inteligência Artificial",
        data: "28 de outubro de 2026",
        carga: "2 horas",
      },
    },
    {
      // Local "on-line" em itálico; o texto deixa de dizer "em {local}" para não ficar "em on-line"
      id: "2026-10-30-local-online",
      campos: { local: "*on-line*" },
      trocarNoTexto: ["em {local}", "{local}"],
    },
    {
      // Uma única assinatura, em caligrafia: "Câmara de Comércio Índia Brasil"
      id: "2026-10-30-assinatura-ccib",
      campos: {
        assinaturas: [
          { manuscrita: "Câmara de Comércio Índia Brasil", nome: "", cargo: "" },
          { manuscrita: "", nome: "", cargo: "" },
        ],
      },
    },
    {
      id: "2026-10-30-era-maiuscula",
      campos: { nomeEvento: "Jornada do Compliance 2026: Ética na Era da Inteligência Artificial" },
    },
  ],
};

export function aplicarAjustesCertificado(eventos) {
  let mudou = false;
  const lista = eventos.map((e) => {
    const nome = (e.evento || "").toLowerCase();
    const trecho = Object.keys(AJUSTES_CERTIFICADO).find((k) => nome.includes(k));
    if (!trecho) return e;
    // certificadoAjuste (texto) era o marcador da primeira versão; agora é uma lista de ids aplicados
    const aplicados = new Set([...(e.certificadoAjustes || []), ...(e.certificadoAjuste ? [e.certificadoAjuste] : [])]);
    let certificado = e.certificado || {};
    let alterou = false;
    AJUSTES_CERTIFICADO[trecho].forEach((ajuste) => {
      if (aplicados.has(ajuste.id)) return;
      certificado = { ...certificado, ...ajuste.campos };
      if (ajuste.trocarNoTexto) {
        const [de, para] = ajuste.trocarNoTexto;
        certificado.texto = (certificado.texto || TEXTO_CERTIFICADO_PADRAO).replace(de, para);
      }
      aplicados.add(ajuste.id);
      alterou = true;
    });
    if (!alterou) return e;
    mudou = true;
    const { certificadoAjuste, ...resto } = e;
    return { ...resto, certificado, certificadoAjustes: [...aplicados] };
  });
  return { lista, mudou };
}

// Ajustes em projetos pedidos à equipe técnica: aplicados uma única vez (campo ajustes do projeto).
// Se o projeto não existir mais, ele é recriado com os dados do ajuste.
const ETAPAS_CODIGO_ETICA = [
  ["Organizar ideias para o Código de Ética", true],
  ["Escrever o Código de Ética", true],
  ["Revisar o Código de Ética", true],
  ["Fazer orçamentos para publicação com diferentes editoras", true],
  ["Escolher uma editora para a publicação", true],
  ["Elaboração de recursos para financiar a publicação e eventos de lançamento", true],
  ["Captação de recursos", false],
  ["Publicação do Código de Ética", false],
];

export const AJUSTES_PROJETOS = [
  {
    id: "2026-11-19-publicacao-codigo-etica",
    projetoId: "pj-seed-codigo-etica-india",
    campos: {
      nome: "Publicação do Código de Ética com características indianas",
      status: "Em andamento",
      etapaAtual: "Captação de recursos",
      tarefas: ETAPAS_CODIGO_ETICA.map(([texto, feito], i) => ({ id: `tf-codigo-etica-${i + 1}`, texto, feito })),
    },
  },
  {
    id: "2026-11-19-capa-codigo-etica",
    projetoId: "pj-seed-codigo-etica-india",
    campos: { imagem: "/projetos/codigo-de-etica-capa.png" },
  },
  {
    // Editora escolhida; o prazo é a entrega dos exemplares prevista no contrato de edição.
    // O contrato em si é anexado pela plataforma (fica no banco), nunca no código.
    id: "2026-11-19-editora-literissima",
    projetoId: "pj-seed-codigo-etica-india",
    campos: { fornecedor: "Literíssima Editora", prazo: "2026-11-30" },
  },
];

export function aplicarAjustesProjetos(projetos = []) {
  let mudou = false;
  let lista = projetos;
  AJUSTES_PROJETOS.forEach((ajuste) => {
    const atual = lista.find((p) => p.id === ajuste.projetoId);
    if (atual && (atual.ajustes || []).includes(ajuste.id)) return;
    mudou = true;
    const base = atual || { id: ajuste.projetoId, descricao: "", prioridade: "Média", responsavel: "", inicio: "", prazo: "", notas: "" };
    const novo = { ...base, ...ajuste.campos, ajustes: [...((atual && atual.ajustes) || []), ajuste.id] };
    lista = atual ? lista.map((p) => (p.id === ajuste.projetoId ? novo : p)) : [novo, ...lista];
  });
  return { lista, mudou };
}

// Ajustes pontuais nos dados salvos, pedidos à equipe técnica. Cada um roda uma única vez
// (o id fica gravado em "ajustes") e mexe só nos itens citados.
const temNome = (texto, nome) => new RegExp(`\\b${nome}\\b`, "i").test(texto || "");

export const AJUSTES_DADOS = [
  {
    id: "2026-12-07-treinamentos-fernanda-luiza",
    // Fernanda concluiu o treinamento; Luiza sai do controle de pendências
    aplicar: (d) => ({
      treinamentosPendentes: (d.treinamentosPendentes || []).filter((p) => !temNome(p.nome, "fernanda") && !temNome(p.nome, "luiza")),
      acoes: (d.acoes || [])
        .filter((a) => !(temNome(a.titulo, "treinamento") && temNome(a.titulo, "luiza")))
        .map((a) => (temNome(a.titulo, "treinamento") && temNome(a.titulo, "fernanda") ? { ...a, feito: true } : a)),
    }),
  },
  {
    id: "2026-12-07-registro-treinamento-fernanda",
    // Registra na planilha o treinamento concluído pela Fernanda (26/11/2026, às 15h)
    aplicar: (d) => {
      const lista = d.treinamentos || [];
      const jaExiste = lista.some((t) => t.data === "2026-11-26" && temNome(t.participantes, "fernanda"));
      if (jaExiste) return {};
      return {
        treinamentos: [
          ...lista,
          { id: "t-2026-11-26-fernanda", data: "2026-11-26", treinamento: "Treinamento de compliance", participantes: "Fernanda", duracao: "40 min", observacoes: "Realizado às 15h" },
        ],
      };
    },
  },
  {
    id: "2026-12-07-duracao-treinamento-fernanda",
    // Duração do treinamento da Fernanda (26/11/2026): 40 min
    aplicar: (d) => ({
      treinamentos: (d.treinamentos || []).map((t) =>
        t.data === "2026-11-26" && temNome(t.participantes, "fernanda") ? { ...t, duracao: "40 min" } : t
      ),
    }),
  },
  {
    id: "2026-12-07-treinamento-anual-2026-concluido",
    // Treinamento anual de integridade 2026 da equipe: concluído
    aplicar: (d) => {
      const lista = d.treinamentosAnuais || [];
      const tem2026 = lista.some((a) => String(a.ano) === "2026");
      const concluido = { status: "Concluído", nota: "toda a equipe" };
      return {
        treinamentosAnuais: tem2026
          ? lista.map((a) => (String(a.ano) === "2026" ? { ...a, ...concluido } : a))
          : [...lista, { id: "anual-2026", ano: "2026", ...concluido }],
      };
    },
  },
  {
    id: "2026-12-07-treinamento-anual-2026-jornada",
    // O treinamento anual de 2026 foi a Jornada do Compliance (28/10/2026, on-line, 2 horas)
    aplicar: (d) => {
      const lista = d.treinamentos || [];
      const jaExiste = lista.some((t) => t.data === "2026-10-28" && /jornada do compliance/i.test(t.treinamento || ""));
      return {
        treinamentosAnuais: (d.treinamentosAnuais || []).map((a) =>
          String(a.ano) === "2026" ? { ...a, nota: "Jornada do Compliance, 28/10/2026" } : a
        ),
        ...(jaExiste ? {} : {
          treinamentos: [
            ...lista,
            {
              id: "t-2026-10-28-jornada",
              data: "2026-10-28",
              treinamento: "Jornada do Compliance 2026: Ética na Era da Inteligência Artificial",
              participantes: "Toda a equipe",
              duracao: "2 horas",
              observacoes: "Treinamento anual de integridade 2026, on-line",
            },
          ],
        }),
      };
    },
  },
  {
    id: "2026-12-07-jornada-horario",
    // Jornada do Compliance como treinamento de toda a equipe: 28/10/2026, das 08:30 às 10:00 (1h30)
    aplicar: (d) => {
      const lista = d.treinamentos || [];
      const linha = {
        data: "2026-10-28",
        treinamento: "Jornada do Compliance: Ética na Era da Inteligência Artificial",
        participantes: "Toda a equipe",
        duracao: "1h30",
        observacoes: "Das 08:30 às 10:00, on-line. Treinamento anual de integridade 2026",
      };
      const eJornada = (t) => t.data === "2026-10-28" && /jornada do compliance/i.test(t.treinamento || "");
      return {
        treinamentos: lista.some(eJornada)
          ? lista.map((t) => (eJornada(t) ? { ...t, ...linha } : t))
          : [...lista, { id: "t-2026-10-28-jornada", ...linha }],
      };
    },
  },
  {
    id: "2026-12-14-onboarding-luana",
    // Onboarding individual da Luana (data e duração a confirmar)
    aplicar: (d) => {
      const lista = d.treinamentos || [];
      if (lista.some((t) => temNome(t.participantes, "luana"))) return {};
      return {
        treinamentos: [
          ...lista,
          { id: "t-onboarding-luana", data: "", treinamento: "Onboarding CCIB", participantes: "Luana", duracao: "", observacoes: "Data e duração a confirmar" },
        ],
      };
    },
  },
];

export function aplicarAjustesDados(dados) {
  const feitos = new Set(dados.ajustes || []);
  const mudancas = {};
  AJUSTES_DADOS.forEach((aj) => {
    if (feitos.has(aj.id)) return;
    Object.assign(mudancas, aj.aplicar({ ...dados, ...mudancas }));
    feitos.add(aj.id);
  });
  if (Object.keys(mudancas).length === 0) return null;
  return { ...mudancas, ajustes: [...feitos] };
}

// "18/11/2026" ou "2026-11-18" vira "2026-11-18"; qualquer outro texto ("Novembro/2026") não é data exata
function paraIso(texto) {
  const s = String(texto || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : "";
}

// Junta as antigas tabelas "Por vir" e "Passados" numa lista única de eventos
export function migrarEventos(futuros = [], passados = []) {
  const converter = (e, status) => {
    const iso = paraIso(e.data);
    return {
      ...e,
      evento: e.evento || "",
      tipo: e.tipo || "Outro",
      status: status || e.status || "Previsto",
      data: iso,
      dataPrevista: iso ? "" : e.data || "",
      programacao: e.programacao || [],
      empresas: e.empresas || [],
    };
  };
  return [...futuros.map((e) => converter(e)), ...passados.map((e) => converter(e, "Realizado"))];
}
