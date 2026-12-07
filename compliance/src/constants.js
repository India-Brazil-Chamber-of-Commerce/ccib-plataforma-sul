// Chaves de armazenamento: cada módulo da plataforma guarda sua própria lista.
// O prefixo "ccib-compliance-" evita misturar com os dados da Plataforma Regional Sul.
export const STORAGE = {
  acoes: "ccib-compliance-acoes",
  indicadores: "ccib-compliance-indicadores",
  politicas: "ccib-compliance-politicas",
  treinamentosAnuais: "ccib-compliance-treinamentos-anuais",
  treinamentosPendentes: "ccib-compliance-treinamentos-pendentes",
  treinamentos: "ccib-compliance-treinamentos",
  conflitos: "ccib-compliance-conflitos",
  brindes: "ccib-compliance-brindes",
  agentes: "ccib-compliance-agentes-publicos",
  eventos: "ccib-compliance-eventos",
  // Formato antigo (tabelas "Por vir" e "Passados"): lido só para migrar para "eventos"
  eventosFuturos: "ccib-compliance-eventos-futuros",
  eventosPassados: "ccib-compliance-eventos-passados",
  duvidas: "ccib-compliance-duvidas",
  projetos: "ccib-compliance-projetos",
  // Ids dos ajustes de dados já aplicados (ver AJUSTES_DADOS em seeds.js)
  ajustes: "ccib-compliance-ajustes",
};

// Chave pública do Web3Forms: os formulários enviam um e-mail para a caixa cadastrada nessa conta.
export const WEB3FORMS_KEY = "d87a9818-8f8e-4b0c-8640-0c343c6172fd";

export const CANAL_DENUNCIAS_URL = "https://sgcompliance.net/sg/camara-de-comercio-india-brasil/";

export const STATUS_POLITICA = ["Vigente", "Em revisão", "Vencida", "Rascunho"];
export const CATEGORIAS_POLITICA = ["Institucional", "Ética e conduta", "Terceiros", "Governança", "Conduta comercial", "Outro"];
export const STATUS_ANUAL = ["Concluído", "Em andamento", "Pendente"];
export const NATUREZAS_CONFLITO = [
  "Relação familiar com associado/fornecedor",
  "Participação societária",
  "Atividade profissional paralela",
  "Recebimento de brinde/benefício relevante",
  "Outro",
];
export const ANALISE_CONFLITO = ["Em análise", "Sem conflito", "Conflito mitigado", "Conflito confirmado"];
export const DIRECOES_BRINDE = ["Recebido", "Oferecido"];
export const SIM_NAO = ["Não", "Sim"];
export const TIPOS_EVENTO = ["Jornada/Semana de compliance", "Webinar", "Treinamento", "Evento institucional", "Outro"];
export const STATUS_EVENTO = ["Previsto", "Confirmado", "Realizado", "Cancelado"];
// Projetos: status (com a cor do cartão) e prioridade
export const STATUS_PROJETO = {
  "Ideia": "#8A93A3",
  "Em planejamento": "#B8862E",
  "Em andamento": "#10309A",
  "Pausado": "#B23A34",
  "Concluído": "#2F7A4F",
};
export const PRIORIDADES_PROJETO = ["Alta", "Média", "Baixa"];
export const STATUS_DUVIDA = ["Aberta", "Respondida"];
export const FORMATOS_EVENTO = ["Presencial", "Online", "Híbrido"];
export const PARTICIPACOES_EMPRESA = ["Palestrante", "Patrocinador", "Apoiador", "Expositor", "Participante"];
export const STATUS_EMPRESA_EVENTO = ["Convidada", "Confirmada", "Recusada"];

// Cor da etiqueta de cada valor (verde = ok, âmbar = atenção, vermelho = problema)
const CORES = {
  green: ["Vigente", "Concluído", "Finalizada", "Baixo", "Sem conflito", "Conflito mitigado", "Confirmado", "Respondida", "Sim", "Confirmada", "Realizado"],
  amber: ["Em revisão", "Rascunho", "Em andamento", "Pendente", "Médio", "Em análise", "Previsto", "Aberta", "Convidada"],
  red: ["Vencida", "Reprovada", "Alto", "Conflito confirmado", "Cancelado", "Recusada"],
};

export function tagColor(value) {
  if (CORES.green.includes(value)) return "green";
  if (CORES.amber.includes(value)) return "amber";
  if (CORES.red.includes(value)) return "red";
  return "gray";
}
