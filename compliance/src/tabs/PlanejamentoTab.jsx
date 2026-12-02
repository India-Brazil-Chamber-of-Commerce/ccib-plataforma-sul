import React, { useEffect, useRef, useState } from "react";
import {
  CircleCheck, CircleDot, Sparkles, BookOpen, MonitorSmartphone, SearchCheck, CalendarHeart, Globe2,
  Newspaper, Megaphone, FileCheck2, GraduationCap, ShieldCheck, Award, Handshake, BadgeCheck, ArrowDown,
  Users, Gift, Landmark, FileText, CalendarDays, Rocket,
} from "lucide-react";
import "./planejamento.css";

// Planejamento 2027 da área de compliance: página contínua, que se revela ao rolar.
// Os números de 2026 vêm dos registros da própria plataforma (sempre atualizados).

const SECOES = [
  { id: "pl-abertura", titulo: "Abertura" },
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
  { meta: "Due diligence de empresas indianas", status: "cumprida", nota: "Cumprida e muito bem feita. Parabéns à equipe da Índia!" },
  { meta: "Maior engajamento da equipe com a plataforma do Pacto Global da ONU", status: "parcial", nota: "Ainda pode melhorar, mas com boas expectativas para 2027." },
];

const ENTREGAS = [
  {
    icone: BookOpen, titulo: "Código de Ética com características indianas", imagem: "/projetos/codigo-de-etica-capa.png",
    texto: "Integridade que conecta. Dharma que transforma. Finalizado em 2026, com publicação contratada com a editora Literíssima.",
  },
  {
    icone: MonitorSmartphone, titulo: "Plataforma de Compliance",
    texto: "Desenvolvida em 2026 com apoio do Claude (IA), traduz o pilar da transparência e aproxima a equipe do programa.",
    lista: ["Registro de reuniões com agentes públicos e de brindes recebidos", "Eventos e treinamentos realizados, à vista de todos", "Políticas internas em tempo real, para consultar e baixar"],
  },
  {
    icone: SearchCheck, titulo: "Due diligence mais estruturada",
    texto: "Processo mais estabelecido nas regionais e na matriz, incluindo a due diligence de empresas indianas.",
  },
  {
    icone: CalendarHeart, titulo: "Mais eventos", imagens: ["/eventos/jornada-do-compliance-2026.png", "/eventos/webinar-crise-nao-marca-hora-martha-becker.webp"],
    texto: "2ª edição da Jornada do Compliance (Ética na Era da Inteligência Artificial) e webinar com Martha Becker sobre o livro Crise Não Marca Hora.",
  },
  { icone: Globe2, titulo: "Pacto Global da ONU", texto: "Continuidade do compromisso, com engajamento da equipe nas plataformas de Agronegócio, Anticorrupção, Direitos Humanos e Meio Ambiente." },
  { icone: Newspaper, titulo: "Newsletter", texto: "Participação periódica do compliance na newsletter da Câmara." },
  { icone: Sparkles, titulo: "Reputação digital", texto: "Melhoria da reputação digital da CCIB, uma das entregas mais marcantes do ano." },
];

const PASSOS_2027 = [
  { icone: Rocket, titulo: "Lançamento e publicação do Código de Ética", texto: "Evento de lançamento e publicação do Código de Ética com características indianas." },
  { icone: FileCheck2, titulo: "Revisão das políticas internas", texto: "Revisar e atualizar as políticas do programa de integridade." },
  { icone: GraduationCap, titulo: "Treinamento com a SG Compliance", texto: "Treinamento com foco em inteligência artificial e novas tecnologias." },
  {
    icone: SearchCheck, titulo: "Aprimorar a due diligence",
    texto: "Incluir no processo o print da aba de Notícias do Google sobre a empresa, para que o compliance analise eventuais notícias negativas. Aprimorar o uso da plataforma Journey e dialogar com a SG Compliance sobre melhorias na plataforma.",
  },
  { icone: ShieldCheck, titulo: "Implantação da ISO na CCIB", texto: "Iniciar a implantação da norma ISO no programa de compliance da Câmara." },
  { icone: Globe2, titulo: "Reorganização do Pacto Global", texto: "Apresentar periodicamente, nas reuniões de compliance, o engajamento da equipe e as reuniões do Pacto de que participou." },
  { icone: Award, titulo: "Mais iniciativas de reconhecimento", texto: "Reconhecer quem registra reuniões com agentes públicos e quem participa do Pacto Global." },
  { icone: Megaphone, titulo: "Retomada dos posts de compliance", texto: "Voltar a publicar conteúdos de compliance, reforçando a reputação digital conquistada em 2026." },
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
    { icone: GraduationCap, valor: (db.treinamentos || []).filter((t) => (t.treinamento || t.data)).length, rotulo: "treinamentos registrados" },
    { icone: Landmark, valor: (db.agentes || []).length, rotulo: "reuniões com agentes públicos registradas" },
    { icone: Gift, valor: (db.brindes || []).length, rotulo: "brindes e hospitalidades registrados" },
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

      {/* Metas 2026 */}
      <div id="pl-metas" className="pl-sec">
        <SecaoTitulo kicker="01 · Metas 2026" titulo="O que prometemos e o que entregamos" />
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
        <SecaoTitulo kicker="02 · Retrospectiva" titulo="Principais entregas de 2026" sub="Um ano importante em termos de cultura para a instituição." />
        <div className="pl-entregas">
          {ENTREGAS.map((e, i) => (
            <Revela key={e.titulo} atraso={(i % 2) * 90} className={`pl-entrega${e.imagem || e.imagens ? " com-img" : ""}${i === 1 ? " destaque" : ""}`}>
              <div className="pl-entrega-texto">
                <span className="pl-entrega-ic"><e.icone size={22} /></span>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
                {e.lista && <ul>{e.lista.map((l) => <li key={l}><BadgeCheck size={15} />{l}</li>)}</ul>}
              </div>
              {e.imagem && <img className="pl-capa" src={e.imagem} alt={e.titulo} />}
              {e.imagens && <div className="pl-imgs">{e.imagens.map((src) => <img key={src} src={src} alt="" />)}</div>}
            </Revela>
          ))}
        </div>
      </div>

      {/* Números */}
      <div id="pl-numeros" className="pl-sec pl-escuro">
        <SecaoTitulo kicker="03 · Transparência" titulo="2026 em números" sub="Números calculados a partir dos registros desta plataforma, sempre atualizados." />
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
        <SecaoTitulo kicker="04 · 2027" titulo="Próximos passos: consolidação e aprimoramento" sub="Os pontos a serem trabalhados ao longo de 2027." />
        <div className="pl-passos">
          {PASSOS_2027.map((p, i) => (
            <Revela key={p.titulo} atraso={(i % 2) * 90} className="pl-passo">
              <span className="pl-passo-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="pl-passo-ic"><p.icone size={22} /></span>
              <div>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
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
