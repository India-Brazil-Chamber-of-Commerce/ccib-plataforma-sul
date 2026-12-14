import React, { useEffect, useRef, useState } from "react";
import {
  CircleCheck, CircleDot, Sparkles, BookOpen, MonitorSmartphone, SearchCheck, CalendarHeart, Globe2,
  Newspaper, Megaphone, FileCheck2, GraduationCap, ShieldCheck, Award, Handshake, BadgeCheck, ArrowDown,
  Users, FileText, CalendarDays, Rocket, Scale, Gift, Landmark, FolderKanban, MessageCircleQuestion,
  ShieldAlert, Mic, Building2, Brain, Lock, Zap, Lightbulb, Target, Eye, ChevronRight, Star, UserPlus,
} from "lucide-react";
import "./planejamento.css";

// Planejamento 2027 da área de compliance: página contínua, que se revela ao rolar.
// Os números de 2026 vêm dos registros da própria plataforma (sempre atualizados).

const SECOES = [
  { id: "pl-abertura", titulo: "Abertura" },
  { id: "pl-identidade", titulo: "Missão, visão e valores" },
  { id: "pl-porque", titulo: "Por que compliance" },
  { id: "pl-metas", titulo: "Metas 2026" },
  { id: "pl-entregas", titulo: "Entregas 2026" },
  { id: "pl-numeros", titulo: "2026 em números" },
  { id: "pl-2027", titulo: "Próximos passos 2027" },
];

const METAS_2026 = [
  { meta: "2ª edição da Compliance Week", status: "cumprida", nota: "O evento cresceu e passou a se chamar Jornada do Compliance." },
  { meta: "Finalizar o Código de Ética com elementos indianos", status: "cumprida", nota: "Código finalizado. Faltam o evento de lançamento e a publicação." },
  { meta: "Continuidade da atualização da planilha de interação com agentes públicos", status: "cumprida", nota: "E melhorada: agora o registro é feito na Plataforma de Compliance." },
  { meta: "Melhoria da reputação digital da CCIB", status: "cumprida", nota: "Cumprida com sucesso: uma das grandes entregas do compliance em 2026." },
  { meta: "100% de atualização da plataforma Journey, da SG Compliance", status: "cumprida", nota: "Plataforma 100% atualizada." },
  { meta: "Due diligence de empresas indianas", status: "cumprida", nota: "Cumprida e muito bem feita." },
  { meta: "Maior engajamento da equipe com a plataforma do Pacto Global da ONU", status: "parcial", nota: "Ainda pode melhorar, mas com boas expectativas para 2027." },
];

// Entregas de 2026 em formato de "história": texto de um lado, imagem ou quadro visual do outro
const ENTREGAS = [
  {
    icone: BookOpen, rotulo: "Ética e cultura", titulo: "Código de Ética com características indianas",
    lead: "Um código com a identidade da Câmara: valores de integridade unidos à tradição indiana do Dharma.",
    detalhes: [
      "Ideias organizadas, texto escrito e revisado ao longo do ano",
      "Orçamentos com diferentes editoras e escolha da Literíssima para a publicação",
      "Plano de recursos para financiar a publicação e os eventos de lançamento",
      "Próximos passos: captação de recursos, lançamento e publicação",
    ],
    chips: ["Ética", "Respeito", "Transparência", "Confiança", "Cooperação", "Responsabilidade", "Excelência", "Sustentabilidade"],
    destaque: { valor: "6 de 8", texto: "etapas do projeto concluídas" },
    visual: { tipo: "capa", src: "/projetos/codigo-de-etica-capa.png", legenda: "Integridade que conecta. Dharma que transforma." },
  },
  {
    icone: MonitorSmartphone, rotulo: "Transparência", titulo: "Plataforma de Compliance",
    lead: "Desenvolvida em 2026 com apoio do Claude (IA), traduz o pilar da transparência e abre espaço para a equipe participar do programa.",
    detalhes: [
      "Políticas internas vigentes, em tempo real, para consultar e baixar",
      "Registro de reuniões com agentes públicos, substituindo a antiga planilha",
      "Registro de brindes e hospitalidades e declaração de conflitos de interesse",
      "Eventos com ficha completa, resumo dos painéis e certificados",
      "Dados compartilhados com toda a equipe e protegidos por senha",
    ],
    selo: { nome: "Regional Nordeste", contexto: "no registro das reuniões com agentes públicos" },
    visual: {
      tipo: "modulos",
      itens: [
        [FileText, "Políticas"], [GraduationCap, "Treinamentos"], [Scale, "Conflitos"], [Gift, "Brindes"],
        [Landmark, "Agentes públicos"], [Globe2, "Pacto Global"], [CalendarDays, "Eventos"], [FolderKanban, "Projetos"],
        [MessageCircleQuestion, "Canal de dúvidas"], [ShieldAlert, "Canal de denúncias"],
      ],
    },
  },
  {
    icone: CalendarHeart, rotulo: "Eventos", titulo: "Jornada do Compliance 2026",
    lead: "A 2ª edição (antiga Compliance Week) discutiu a Ética na Era da Inteligência Artificial.",
    detalhes: [
      "28 de outubro de 2026, das 08:30 às 10:00, on-line",
      "Abertura com Dr. Siqueira Castro: ética, governança e a tradição do Dharma",
      "SG Compliance: cultura de integridade e diretrizes éticas para o uso de IA",
      "Andersen Ballão Advogados: Shadow AI e como governar o uso de IA na prática",
      "Valeu como treinamento anual de integridade de toda a equipe, com certificados",
    ],
    destaque: { valor: "1h30", texto: "de conteúdo para toda a equipe" },
    visual: { tipo: "convite", src: "/eventos/jornada-do-compliance-2026.png" },
  },
  {
    icone: Mic, rotulo: "Eventos", titulo: "Webinar Crise Não Marca Hora",
    lead: "Como preparar sua empresa para momentos decisivos, com Martha Becker, autora do livro Crise Não Marca Hora e especialista em gestão de crises.",
    detalhes: [
      "1º de setembro de 2026, às 9h, pelo Teams",
      "Evento aberto ao público",
      "Estratégia, comunicação e os desafios de proteger marcas e negócios em tempos de incerteza",
    ],
    visual: { tipo: "convite", src: "/eventos/webinar-crise-nao-marca-hora-martha-becker.webp" },
  },
  {
    icone: SearchCheck, rotulo: "Terceiros", titulo: "Due diligence mais estruturada",
    lead: "O processo ficou mais estabelecido, tanto nas regionais quanto na matriz.",
    detalhes: [
      "Política de Due Diligence de Integridade como referência",
      "Due diligence de empresas indianas: cumprida e muito bem feita",
      "Plataforma Journey, da SG Compliance, 100% atualizada",
    ],
    selo: { nome: "Equipe Índia" },
    visual: { tipo: "fluxo", passos: [["Regionais", Building2], ["Matriz", Landmark], ["Índia", Globe2]] },
  },
  {
    icone: Globe2, rotulo: "Sustentabilidade", titulo: "Pacto Global da ONU",
    lead: "Continuidade do compromisso com os Dez Princípios, com a equipe organizada em quatro plataformas de atuação.",
    detalhes: ["Engajamento parcial em 2026, com boas expectativas para 2027"],
    visual: {
      tipo: "pacto",
      plataformas: [
        ["🌾", "Agronegócio", "Gustavo, Luana, Isabella"],
        ["⚖️", "Anticorrupção", "Bianca, Bernardo, Leonardo"],
        ["🤝", "Direitos Humanos", "Gabriel, Gabriela, Pedro"],
        ["🌍", "Meio Ambiente", "Endryo, Fernanda"],
      ],
    },
  },
];

// Entregas menores, em cartões lado a lado
const ENTREGAS_EXTRAS = [
  { icone: GraduationCap, titulo: "Treinamentos e integração", texto: "Treinamento anual de integridade concluído com a Jornada do Compliance e integração de compliance para novos colaboradores." },
  { icone: Newspaper, titulo: "Newsletter", texto: "Participação periódica do compliance na newsletter da Câmara, levando o tema para o dia a dia da equipe." },
  { icone: Sparkles, titulo: "Reputação digital", texto: "Melhoria da reputação digital da CCIB: meta cumprida com sucesso e uma das entregas mais marcantes do ano." },
];

function VisualEntrega({ visual, titulo }) {
  if (visual.tipo === "capa") {
    return (
      <div className="pl-vis pl-vis-capa">
        <img src={visual.src} alt={titulo} />
        <span>{visual.legenda}</span>
      </div>
    );
  }
  if (visual.tipo === "convite") {
    return <div className="pl-vis pl-vis-convite"><img src={visual.src} alt={titulo} /></div>;
  }
  if (visual.tipo === "modulos") {
    return (
      <div className="pl-vis pl-vis-modulos">
        {visual.itens.map(([I, nome]) => (
          <div key={nome}><I size={20} /><span>{nome}</span></div>
        ))}
      </div>
    );
  }
  if (visual.tipo === "fluxo") {
    return (
      <div className="pl-vis pl-vis-fluxo">
        {visual.passos.map(([nome, I], i) => (
          <React.Fragment key={nome}>
            <div><I size={26} /><span>{nome}</span></div>
            {i < visual.passos.length - 1 && <i />}
          </React.Fragment>
        ))}
      </div>
    );
  }
  if (visual.tipo === "pacto") {
    return (
      <div className="pl-vis pl-vis-pacto">
        {visual.plataformas.map(([ic, nome, pessoas]) => (
          <div key={nome}><span className="pl-pacto-ic">{ic}</span><strong>{nome}</strong><span>{pessoas}</span></div>
        ))}
      </div>
    );
  }
  return null;
}

// Missão, visão e valores oficiais da CCIB (Código de Conduta Ética, item 3)
const MISSAO = "Atuar de acordo com a Visão e os Valores da instituição, gerando oportunidades e promovendo negócios para nossos associados, contribuindo para o fortalecimento da relação comercial e cultural entre Índia e Brasil.";
const VISAO = "Ser referência no fomento das relações comerciais e culturais entre Brasil e Índia por meio de produtos e serviços diferenciados e inovadores.";
const VALORES = [
  [Award, "Excelência"],
  [ShieldCheck, "Integridade"],
  [Lock, "Segurança"],
  [Zap, "Dinamismo"],
  [Lightbulb, "Inovação"],
  [Rocket, "Proatividade"],
];

// Por que a Câmara precisa de um programa de compliance
const PORQUES = [
  { icone: ShieldCheck, titulo: "Protege a reputação e a continuidade", texto: "Compliance não é custo nem formalidade: é o que protege a imagem da Câmara e a perenidade das suas atividades." },
  { icone: Handshake, titulo: "Gera confiança na ponte Índia Brasil", texto: "Associados, parceiros, autoridades e empresas dos dois países precisam saber que a Câmara age com integridade. Confiança é a base dos negócios que promovemos." },
  { icone: Scale, titulo: "Previne riscos legais", texto: "A Lei Anticorrupção (Lei 12.846/2013) considera a existência e a efetividade de um programa de integridade. A LGPD exige cuidado com os dados pessoais que tratamos." },
  { icone: Landmark, titulo: "Dá segurança no contato com o poder público", texto: "Missões, eventos e delegações envolvem agentes públicos. Regras claras e registros protegem a equipe e a instituição." },
  { icone: SearchCheck, titulo: "Cuida de quem caminha com a gente", texto: "Associados, fornecedores e parceiros também representam riscos. A due diligence ajuda a escolher bem e a fortalecer uma cadeia ética." },
  { icone: Users, titulo: "Fortalece a cultura e dá voz à equipe", texto: "Valores claros, treinamentos e canais seguros de dúvidas e denúncias fazem cada colaborador saber como agir nas escolhas difíceis." },
  { icone: Brain, titulo: "Prepara para a IA e as novas tecnologias", texto: "Novas ferramentas trazem ganhos e riscos, como exposição de dados e informações incorretas. Governança permite usá-las com segurança." },
];

// Próximos passos de 2027: por que, como e o que se espera de cada um (sem responsáveis, por enquanto)
const PASSOS_2027 = [
  {
    icone: Rocket, tema: "Ética e cultura", titulo: "Lançamento e publicação do Código de Ética",
    resumo: "Levar o Código de Ética com características indianas da gaveta para as mãos de associados e parceiros.",
    porque: "O código foi finalizado em 2026, com 6 de 8 etapas concluídas e editora escolhida.",
    como: ["Concluir a captação de recursos", "Publicar a edição impressa com a Literíssima", "Organizar o evento de lançamento", "Definir a distribuição dos exemplares"],
    resultado: "Código publicado e apresentado como marca da integridade da Câmara.",
  },
  {
    icone: FileCheck2, tema: "Governança", titulo: "Revisão das políticas internas",
    resumo: "Manter as políticas atualizadas com a realidade da Câmara e das novas tecnologias.",
    porque: "As seis políticas vigentes tiveram a última revisão em 2024.",
    como: ["Revisar Código de Conduta e políticas de agentes públicos, conflitos, brindes e due diligence", "Incluir orientações sobre IA e novas tecnologias", "Alinhar os valores do Código de Conduta com os do novo Código de Ética", "Publicar as novas versões na plataforma"],
    resultado: "Políticas revisadas, coerentes entre si e disponíveis a todos em tempo real.",
  },
  {
    icone: GraduationCap, tema: "Capacitação", titulo: "Treinamento com a SG Compliance",
    resumo: "Treinamento com foco em inteligência artificial e novas tecnologias.",
    porque: "A Jornada do Compliance 2026 mostrou que a IA já está no dia a dia das empresas, com ou sem regras.",
    como: ["Definir conteúdo e formato com a SG Compliance", "Envolver toda a equipe", "Registrar na plataforma e emitir certificados"],
    resultado: "Equipe preparada para usar IA com segurança e responsabilidade.",
  },
  {
    icone: SearchCheck, tema: "Terceiros", titulo: "Aprimorar a due diligence",
    resumo: "Dar um passo além no processo que se consolidou em 2026.",
    porque: "A due diligence ficou mais estruturada nas regionais, na matriz e na Índia. Agora é hora de refinar.",
    como: ["Incluir o print da aba de Notícias do Google sobre a empresa", "Compliance analisa eventuais notícias negativas", "Aprimorar o uso da plataforma Journey", "Dialogar com a SG Compliance sobre melhorias na Journey"],
    resultado: "Decisões mais seguras sobre associados, fornecedores e parceiros.",
  },
  {
    icone: ShieldCheck, tema: "Certificação", titulo: "Implantação da ISO 37301 na CCIB",
    resumo: "Iniciar a implantação da ISO 37301, a norma internacional de sistemas de gestão de compliance.",
    porque: "Uma norma internacional dá método ao programa e reconhecimento externo.",
    como: ["Fazer o diagnóstico do programa atual frente aos requisitos da ISO 37301", "Identificar as lacunas e priorizar os ajustes", "Montar o plano de implantação"],
    resultado: "Programa de compliance alinhado a padrões internacionais.",
  },
  {
    icone: Globe2, tema: "Sustentabilidade", titulo: "Reorganização do Pacto Global",
    resumo: "Dar mais ritmo e visibilidade ao trabalho das quatro plataformas.",
    porque: "O engajamento foi parcial em 2026, com boas expectativas para 2027.",
    como: ["Apresentar periodicamente, nas reuniões de compliance, o engajamento da equipe", "Mostrar as reuniões do Pacto de que a equipe participou", "Revisar a composição das plataformas"],
    resultado: "Equipe mais engajada e compromisso com os Dez Princípios mais visível.",
  },
  {
    icone: Award, tema: "Cultura", titulo: "Mais iniciativas de reconhecimento",
    resumo: "Valorizar quem faz o compliance acontecer no dia a dia.",
    porque: "Cultura se fortalece quando o comportamento certo é visto e valorizado.",
    como: ["Reconhecer quem registra reuniões com agentes públicos", "Reconhecer quem participa do Pacto Global", "Divulgar os reconhecimentos para a equipe"],
    resultado: "Mais registros, mais participação e mais orgulho do programa.",
  },
  {
    icone: Megaphone, tema: "Comunicação", titulo: "Retomada dos posts de compliance",
    resumo: "Voltar a publicar conteúdos de compliance nos canais da Câmara.",
    porque: "A reputação digital foi uma das grandes entregas de 2026 e precisa ser mantida.",
    como: ["Retomar a publicação periódica de posts", "Manter a participação na newsletter", "Aproveitar os temas da Jornada e do Código de Ética"],
    resultado: "Compliance presente e visível para associados, parceiros e mercado.",
  },
];

// Faz o elemento aparecer quando entra na tela
function useRevela() {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) { setVisivel(true); return undefined; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisivel(true); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visivel];
}

function Revela({ children, atraso = 0, className = "", as: Tag = "div" }) {
  const [ref, visivel] = useRevela();
  return (
    <Tag ref={ref} className={`pl-revela${visivel ? " visivel" : ""} ${className}`} style={{ transitionDelay: `${atraso}ms` }}>
      {children}
    </Tag>
  );
}

function Contador({ valor }) {
  const [ref, visivel] = useRevela();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!visivel) return undefined;
    const inicio = performance.now();
    const dur = 1100;
    let raf;
    const passo = (t) => {
      const p = Math.min(1, (t - inicio) / dur);
      setN(Math.round(valor * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [visivel, valor]);
  return <span ref={ref} className="pl-cont">{n}</span>;
}

function SecaoTitulo({ kicker, titulo, sub }) {
  return (
    <Revela className="pl-sec-cab">
      <span className="pl-kicker">{kicker}</span>
      <h2>{titulo}</h2>
      {sub && <p>{sub}</p>}
    </Revela>
  );
}

const ano = (e) => String(e.data || e.dataPrevista || "").includes("2026");

export default function PlanejamentoTab({ db }) {
  const [ativa, setAtiva] = useState(SECOES[0].id);

  // Índice: acompanha a seção visível
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => { if (e.isIntersecting) setAtiva(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECOES.forEach((s) => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const cumpridas = METAS_2026.filter((m) => m.status === "cumprida").length;
  const parciais = METAS_2026.filter((m) => m.status === "parcial").length;

  const numeros = [
    { icone: CalendarDays, valor: (db.eventos || []).filter((e) => ano(e) && e.status !== "Cancelado").length, rotulo: "eventos de compliance em 2026" },
    // Números de treinamentos informados pela área de compliance (não dependem da planilha)
    { icone: UserPlus, valor: 4, rotulo: "treinamentos de onboarding" },
    { icone: GraduationCap, valor: 2, rotulo: "treinamentos coletivos" },
    { icone: FileText, valor: (db.politicas || []).filter((p) => p.status === "Vigente").length, rotulo: "políticas vigentes disponíveis" },
    { icone: Users, valor: 4, rotulo: "plataformas do Pacto Global com a equipe" },
  ];

  return (
    <section className="panel active pl">
      <nav className="pl-indice" aria-label="Seções do planejamento">
        {SECOES.map((s, i) => (
          <button key={s.id} className={ativa === s.id ? "ativa" : ""} onClick={() => ir(s.id)}>
            <span>{String(i + 1).padStart(2, "0")}</span>{s.titulo}
          </button>
        ))}
      </nav>

      {/* Abertura */}
      <div id="pl-abertura" className="pl-hero">
        <div className="pl-hero-fundo" />
        <Revela className="pl-hero-conteudo">
          <span className="pl-kicker claro">Compliance CCIB · Planejamento</span>
          <h1>2026 foi o ano da <em>cultura</em>.<br />2027 será o ano da <em>consolidação</em>.</h1>
          <p>Em 2026, o compliance passou a ser lembrado e citado pela equipe em vários momentos do dia a dia da Câmara. Agora é hora de consolidar o que construímos e aprimorar o que sempre pode melhorar.</p>
          <button className="pl-descer" onClick={() => ir("pl-metas")}>Role para ver <ArrowDown size={16} /></button>
        </Revela>
      </div>

      {/* Missão, visão e valores */}
      <div id="pl-identidade" className="pl-sec">
        <SecaoTitulo kicker="01 · Identidade" titulo="Missão, visão e valores da CCIB" sub="O ponto de partida do nosso programa de compliance." />
        <div className="pl-mv">
          <Revela className="pl-mv-card">
            <span className="pl-mv-ic"><Target size={24} /></span>
            <span className="pl-mv-rotulo">Missão</span>
            <p>{MISSAO}</p>
          </Revela>
          <Revela atraso={120} className="pl-mv-card">
            <span className="pl-mv-ic"><Eye size={24} /></span>
            <span className="pl-mv-rotulo">Visão</span>
            <p>{VISAO}</p>
          </Revela>
        </div>
        <Revela className="pl-valores-cab"><span className="pl-mv-rotulo">Valores</span></Revela>
        <div className="pl-valores">
          {VALORES.map(([I, nome], i) => (
            <Revela key={nome} atraso={i * 80} className="pl-valor">
              <I size={22} />
              <strong>{nome}</strong>
            </Revela>
          ))}
        </div>
        <Revela className="pl-fonte">Fonte: Código de Conduta Ética da CCIB.</Revela>
      </div>

      {/* Por que compliance */}
      <div id="pl-porque" className="pl-sec">
        <SecaoTitulo kicker="02 · Propósito" titulo="Por que é importante ter um compliance?" sub="Mais do que cumprir regras: é o que sustenta a confiança na Câmara e nas relações entre a Índia e o Brasil." />
        <div className="pl-porques">
          {PORQUES.map((p, i) => (
            <Revela key={p.titulo} atraso={(i % 3) * 90} className="pl-porque">
              <span className="pl-porque-ic"><p.icone size={24} /></span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </Revela>
          ))}
          <Revela atraso={180} className="pl-porque pl-porque-frase">
            <span className="pl-porque-aspas">“</span>
            <p>A cultura se revela nas decisões sobre escolhas difíceis.</p>
            <span className="pl-porque-autor">SG Compliance · Jornada do Compliance 2026</span>
          </Revela>
        </div>
      </div>

      {/* Metas 2026 */}
      <div id="pl-metas" className="pl-sec">
        <SecaoTitulo kicker="03 · Metas 2026" titulo="O que prometemos e o que entregamos" />
        <Revela className="pl-placar">
          <div><strong><Contador valor={cumpridas} /></strong><span>de {METAS_2026.length} metas cumpridas</span></div>
          <div className="pl-placar-barra">
            <div className="ok" style={{ width: `${(cumpridas / METAS_2026.length) * 100}%` }} />
            <div className="parcial" style={{ width: `${(parciais / METAS_2026.length) * 100}%` }} />
          </div>
          <span className="pl-placar-leg"><i className="ok" /> cumprida <i className="parcial" /> parcial</span>
        </Revela>
        <ol className="pl-metas">
          {METAS_2026.map((m, i) => (
            <Revela as="li" key={m.meta} atraso={i * 70} className={`pl-meta ${m.status}`}>
              <span className="pl-meta-ic">{m.status === "cumprida" ? <CircleCheck size={26} /> : <CircleDot size={26} />}</span>
              <div>
                <strong>{m.meta}</strong>
                <span>{m.nota}</span>
              </div>
              <em>{m.status === "cumprida" ? "Cumprida" : "Parcial"}</em>
            </Revela>
          ))}
        </ol>
      </div>

      {/* Entregas */}
      <div id="pl-entregas" className="pl-sec pl-creme">
        <SecaoTitulo kicker="04 · Retrospectiva" titulo="Principais entregas de 2026" sub="Um ano importante em termos de cultura para a instituição." />
        <div className="pl-historias">
          {ENTREGAS.map((e, i) => (
            <Revela key={e.titulo} className={`pl-historia${i % 2 ? " invertida" : ""}`}>
              <div className="pl-historia-texto">
                <span className="pl-historia-rotulo"><e.icone size={15} /> {e.rotulo}</span>
                <h3>{e.titulo}</h3>
                <p className="pl-historia-lead">{e.lead}</p>
                <ul>{e.detalhes.map((d) => <li key={d}><BadgeCheck size={16} />{d}</li>)}</ul>
                {e.chips && <div className="pl-chips">{e.chips.map((c) => <span key={c}>{c}</span>)}</div>}
                {e.destaque && <div className="pl-historia-destaque"><strong>{e.destaque.valor}</strong><span>{e.destaque.texto}</span></div>}
                {e.selo && (
                  <div className="pl-selo">
                    <span className="pl-selo-ic"><Star size={16} /></span>
                    <span className="pl-selo-texto"><em>Destaque:</em> <strong>{e.selo.nome}</strong>{e.selo.contexto && <small>{e.selo.contexto}</small>}</span>
                  </div>
                )}
              </div>
              <VisualEntrega visual={e.visual} titulo={e.titulo} />
            </Revela>
          ))}
        </div>
        <div className="pl-extras">
          {ENTREGAS_EXTRAS.map((e, i) => (
            <Revela key={e.titulo} atraso={i * 90} className="pl-extra">
              <span className="pl-entrega-ic"><e.icone size={22} /></span>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </Revela>
          ))}
        </div>
      </div>

      {/* Números */}
      <div id="pl-numeros" className="pl-sec pl-escuro">
        <SecaoTitulo kicker="05 · Transparência" titulo="2026 em números" sub="Os números do programa de compliance da CCIB em 2026." />
        <div className="pl-numeros">
          {numeros.map((n, i) => (
            <Revela key={n.rotulo} atraso={i * 80} className="pl-numero">
              <n.icone size={22} />
              <strong><Contador valor={n.valor} /></strong>
              <span>{n.rotulo}</span>
            </Revela>
          ))}
        </div>
      </div>

      {/* 2027 */}
      <div id="pl-2027" className="pl-sec">
        <SecaoTitulo kicker="06 · 2027" titulo="Próximos passos: consolidação e aprimoramento" sub="Os pontos a serem trabalhados ao longo de 2027." />
        <div className="pl-passos2">
          {PASSOS_2027.map((p, i) => (
            <Revela key={p.titulo} className="pl-passo2">
              <div className="pl-passo2-lado">
                <span className="pl-passo2-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="pl-passo2-ic"><p.icone size={24} /></span>
              </div>
              <div className="pl-passo2-corpo">
                <span className="pl-historia-rotulo">{p.tema}</span>
                <h3>{p.titulo}</h3>
                <p className="pl-passo2-resumo">{p.resumo}</p>
                <div className="pl-passo2-grade">
                  <div className="pl-passo2-bloco porque">
                    <span>Por quê</span>
                    <p>{p.porque}</p>
                  </div>
                  <div className="pl-passo2-bloco como">
                    <span>Como</span>
                    <ul>{p.como.map((c) => <li key={c}><ChevronRight size={14} />{c}</li>)}</ul>
                  </div>
                  <div className="pl-passo2-bloco resultado">
                    <span>Resultado esperado</span>
                    <p>{p.resultado}</p>
                  </div>
                </div>
              </div>
            </Revela>
          ))}
        </div>
        <Revela className="pl-fim">
          <Handshake size={28} />
          <blockquote>“Compliance é um processo contínuo, não um evento único.”</blockquote>
          <span>Stephen Cohen</span>
        </Revela>
      </div>
    </section>
  );
}
