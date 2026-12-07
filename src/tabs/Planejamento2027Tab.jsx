import React from "react";
import {
  CalendarDays, Plane, Mic2, Wallet, Building2, Handshake, ShieldCheck, Landmark, PiggyBank, Lightbulb,
  Video, Sparkles, TrendingUp, ArrowRight, Users, MapPin, Flag, Megaphone, Trophy, CheckCircle2, Clock, XCircle, HelpCircle, Goal,
} from "lucide-react";
import {
  AREAS_2026, CENARIOS_2027, POSSIVEIS_ASSOCIADOS, EVENTOS_ORGANIZADOS_2026,
  EVENTOS_PARTICIPACAO_2026, MISSOES_2026, PROJETOS_2027_2028, CALENDARIO_2027, METAS_2026,
} from "../data/planejamento2027";
import { NEGOCIOS_HUBSPOT } from "../data/seeds";
import { RESPONSAVEIS } from "../constants";
import IndicadorComercial, { listaComercial, hojeIso } from "../components/IndicadorComercial";
import Financeiro2026 from "../components/Financeiro2026";
import Comparativo2025 from "../components/Comparativo2025";

const NAVY = "#0B2545";
const NAVY_2 = "#13315C";
const SAFFRON = "#FF9933";
const LARANJA = "#B8752E";
const VERDE = "#0E7C3A";
const TINTA = "#1B2438";
const CINZA = "#566175";
const mono = "'IBM Plex Mono', monospace";
const serif = "'Fraunces', serif";

const normalizar = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const ICONES_AREA = [Handshake, ShieldCheck, Landmark, PiggyBank, Lightbulb, Megaphone];
const ICONE_TIPO = { "Missão": Plane, Evento: CalendarDays, Webinar: Video };
const COR_TIPO = { "Missão": VERDE, Evento: LARANJA, Webinar: NAVY_2 };
const MESES_2027 = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const TIPO_CAL = {
  missao: { label: "Missão", cor: VERDE },
  evento: { label: "Evento da Câmara", cor: LARANJA },
  webinar: { label: "Webinar", cor: NAVY_2 },
  participacao: { label: "Evento externo", cor: "#7A5AA6" },
};

function CabecalhoParte({ numero, rotulo, titulo }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "34px 0 16px", background: "linear-gradient(135deg, #EEF3FA 0%, #E3EBF5 100%)", borderRadius: 14, padding: "14px 20px", borderLeft: `4px solid ${SAFFRON}` }}>
      <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 40, lineHeight: 0.9, color: "transparent", WebkitTextStroke: `1.5px ${LARANJA}` }}>{numero}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.1em", textTransform: "uppercase", color: LARANJA }}>{rotulo}</div>
        <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 23, color: NAVY, margin: "2px 0 0" }}>{titulo}</h3>
      </div>
    </div>
  );
}

function Cartao({ icone: Icone, titulo, subtitulo, cor = NAVY, children, style }) {
  return (
    <section style={{ background: "#FFFFFF", border: "1px solid #E3E6EC", borderRadius: 14, padding: "18px 20px", boxShadow: "0 1px 2px rgba(11,37,69,0.04), 0 8px 24px -16px rgba(11,37,69,0.18)", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: subtitulo ? 2 : 14 }}>
        {Icone && (
          <span style={{ width: 32, height: 32, borderRadius: 9, background: `${cor}14`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icone size={17} color={cor} />
          </span>
        )}
        <h4 style={{ fontFamily: serif, fontWeight: 600, fontSize: 17, color: NAVY, margin: 0 }}>{titulo}</h4>
      </div>
      {subtitulo && <p style={{ fontSize: 12.5, color: CINZA, margin: "4px 0 14px 42px" }}>{subtitulo}</p>}
      {children}
    </section>
  );
}

function ADefinir({ texto = "a definir", claro }) {
  return (
    <span style={{
      fontFamily: mono, fontSize: 10.5, whiteSpace: "nowrap", borderRadius: 20, padding: "2px 9px",
      color: claro ? "rgba(255,255,255,0.75)" : "#8992A6",
      background: claro ? "rgba(255,255,255,0.08)" : "#F5F6F9",
      border: `1px dashed ${claro ? "rgba(255,255,255,0.3)" : "#D6DAE2"}`,
    }}>
      {texto}
    </span>
  );
}

const SITUACAO = {
  superada: { label: "Concluída com sucesso", cor: "#FFFFFF", fundo: VERDE, borda: VERDE, icone: Trophy },
  atingida: { label: "Atingida", cor: VERDE, fundo: "#EAF5EE", icone: CheckCircle2 },
  andamento: { label: "Em andamento", cor: "#2F6FB0", fundo: "#EBF2FA", icone: Clock },
  parcial: { label: "Parcialmente atingida", cor: "#9A5B12", fundo: "#FCF3E6", borda: "#D9822B", icone: Clock },
  nao: { label: "Não atingida", cor: "#C1502E", fundo: "#FDF2F0", icone: XCircle },
  confirmar: { label: "A confirmar", cor: "#8992A6", fundo: "#F1F3F7", icone: HelpCircle },
};

function MetasAno({ metas }) {
  const atingidas = metas.filter((m) => m.situacao === "atingida" || m.situacao === "superada").length;
  return (
    <Cartao icone={Goal} titulo="Metas Gerais 2026" subtitulo={`${atingidas} de ${metas.length} metas concluídas com sucesso${metas.some((m) => m.situacao === "parcial") ? `, ${metas.filter((m) => m.situacao === "parcial").length} parcialmente atingida` : ""}.`} cor={VERDE} style={{ marginBottom: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 12 }}>
        {metas.map((m) => {
          const st = SITUACAO[m.situacao] || SITUACAO.confirmar;
          const Icone = st.icone;
          const temTexto = !!m.realizadoTexto && typeof m.pct === "number";
          const temNumero = (typeof m.alvo === "number" && typeof m.realizado === "number") || temTexto;
          const pct = temTexto ? m.pct : temNumero ? Math.round((m.realizado / m.alvo) * 100) : null;
          const corBarra = m.situacao === "superada" || m.situacao === "atingida" ? VERDE : m.situacao === "nao" ? "#C1502E" : m.situacao === "parcial" ? "#D9822B" : "#2F6FB0";
          const subiu = temNumero && (temTexto ? pct >= 100 : m.realizado >= m.alvo);
          const SetaIcone = subiu ? TrendingUp : ArrowRight;
          return (
            <div key={m.id} style={{ border: "1px solid #E9ECF2", borderTop: `4px solid ${st.borda || st.cor}`, borderRadius: 14, padding: "16px 18px", background: m.situacao === "superada" ? "linear-gradient(180deg, #F3FAF6 0%, #FFFFFF 70%)" : "#FFFFFF", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 17, color: NAVY, lineHeight: 1.25 }}>{m.meta}</div>
                  <div style={{ fontFamily: mono, fontSize: 10.5, color: "#8992A6", marginTop: 3 }}>Prazo: {m.prazo}</div>
                </div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: st.fundo, color: st.cor, borderRadius: 20, padding: "5px 11px", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0 }}>
                  <Icone size={14} /> {st.label}
                </span>
              </div>

              {/* Meta → Resultado */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 10 }}>
                <div style={{ background: "#F5F7FA", borderRadius: 12, padding: "10px 12px", textAlign: "center" }}>
                  <div style={{ fontFamily: mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8992A6" }}>Meta</div>
                  <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 30, color: "#566175", lineHeight: 1.1, marginTop: 2 }}>{typeof m.alvo === "number" ? m.alvo : m.alvoTexto}</div>
                  <div style={{ fontSize: 11.5, color: "#8992A6" }}>{typeof m.alvo === "number" ? m.unidade : m.alvoNota}</div>
                </div>
                <span style={{ width: 36, height: 36, borderRadius: "50%", background: temNumero ? `${corBarra}18` : "#F1F3F7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <SetaIcone size={18} color={temNumero ? corBarra : "#A3ABBB"} />
                </span>
                <div style={{ background: temNumero ? `${corBarra}12` : "#F5F7FA", border: temNumero ? `1px solid ${corBarra}33` : "1px dashed #D6DAE2", borderRadius: 12, padding: "10px 12px", textAlign: "center" }}>
                  <div style={{ fontFamily: mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: temNumero ? corBarra : "#8992A6" }}>Resultado</div>
                  <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 30, color: temNumero ? corBarra : "#A3ABBB", lineHeight: 1.1, marginTop: 2 }}>{temTexto ? m.realizadoTexto : temNumero ? m.realizado : "?"}</div>
                  <div style={{ fontSize: 11.5, color: "#8992A6" }}>{temTexto ? m.realizadoNota : temNumero ? m.unidade : "a confirmar"}</div>
                </div>
              </div>

              {temNumero && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 5 }}>
                    <span style={{ fontSize: 11.5, color: CINZA }}>{temTexto ? m.faltaTexto : subiu ? `${m.realizado - m.alvo > 0 ? `+${m.realizado - m.alvo} acima da meta` : "Meta atingida"}` : `Faltam ${m.alvo - m.realizado}`}</span>
                    <span style={{ fontFamily: mono, fontSize: 12, fontWeight: 600, color: corBarra }}>{pct}%</span>
                  </div>
                  <div style={{ height: 8, background: "#EEF1F5", borderRadius: 6, overflow: "hidden" }}>
                    <div style={{ width: `${Math.min(pct, 100)}%`, height: "100%", background: `linear-gradient(90deg, ${corBarra}AA, ${corBarra})`, borderRadius: 6 }} />
                  </div>
                </div>
              )}

              <div style={{ fontSize: 12.5, color: TINTA, lineHeight: 1.45, borderTop: "1px solid #F1F3F7", paddingTop: 10 }}>
                {m.resultado}
                {m.saidas && m.saidas.length > 0 && (
                  <div style={{ marginTop: 8 }}>
                    <div style={{ fontFamily: mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", color: "#8992A6" }}>Saíram em 2026 ({m.saidas.length})</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 4 }}>
                      {m.saidas.map((n) => (
                        <span key={n} style={{ fontSize: 11.5, color: "#7A4A3A", background: "#FBF1EE", border: "1px solid #F1DDD6", borderRadius: 20, padding: "2px 9px" }}>{n}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Cartao>
  );
}

export default function Planejamento2027Tab({ members = [], meetings = [] }) {
  // Mesmo número do Indicador comercial: reuniões com empresas e instituições já realizadas no ano
  const hojeStr = hojeIso();
  const reunioes2026 = listaComercial(meetings).filter((r) => r.tipo === "reuniao" && r.data <= hojeStr).length;

  const kpis = [
    { valor: reunioes2026, label: "reuniões comerciais", icone: Users },
    { valor: EVENTOS_ORGANIZADOS_2026.length, label: "eventos organizados", icone: Sparkles },
    { valor: EVENTOS_PARTICIPACAO_2026.length, label: "eventos com participação ativa", icone: Mic2 },
    { valor: MISSOES_2026.length, label: "missões organizadas", icone: Plane },
  ];

  const ativos = (members || []).filter((m) => m.status === "ativo").length;
  const outrasRegionais = (members || []).filter((m) => m.status === "outra_regional").length;
  const totalAssociados = ativos + outrasRegionais;
  // Associados que saíram em 2026 (ex-associados com ano de saída 2026 na aba Empresas)
  const saidas2026 = (members || [])
    .filter((m) => m.status === "ex_associado" && String(m.anoSaida || "").trim() === "2026")
    .map((m) => m.nome)
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
  const metas = METAS_2026.map((m) => {
    if (m.id !== "associados") return m;
    const fimPrazo = new Date() > new Date(2026, 11, 31, 23, 59);
    return {
      ...m,
      resultado: `${ativos} associados pela Regional Sul + ${outrasRegionais} de outras regionais = ${totalAssociados} no total`,
      saidas: saidas2026,
      realizado: totalAssociados,
      situacao: totalAssociados >= m.alvo ? "atingida" : fimPrazo ? "nao" : "andamento",
    };
  });

  const negocio = (empresa) => NEGOCIOS_HUBSPOT.find((n) => normalizar(n.empresa) === normalizar(empresa));
  const resp = (id) => RESPONSAVEIS.find((r) => r.id === id);

  return (
    <div>
      {/* Capa */}
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 18, background: "linear-gradient(135deg, #EEF3FA 0%, #E3EBF5 100%)", color: NAVY, padding: "30px 30px 24px", marginBottom: 8 }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: `linear-gradient(90deg, ${SAFFRON} 0 33.3%, #FFFFFF 33.3% 66.6%, #138808 66.6% 100%)` }} />
        <div style={{ position: "absolute", right: -60, top: -60, width: 260, height: 260, borderRadius: "50%", border: "36px solid rgba(255,153,51,0.08)" }} />
        <div style={{ position: "absolute", right: 90, bottom: -90, width: 180, height: 180, borderRadius: "50%", border: "26px solid rgba(255,255,255,0.45)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: LARANJA }}>Câmara de Comércio Índia Brasil · Regional Sul</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: 38, margin: "8px 0 6px", lineHeight: 1.05 }}>Planejamento 2027</h2>
          <p style={{ fontSize: 14, color: "#4A5872", margin: 0, maxWidth: 620, lineHeight: 1.55 }}>
            O balanço do que a Regional Sul entregou em 2026 e os projetos que vão orientar 2027 e 2028.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginTop: 22 }}>
            {kpis.map((k) => {
              const Icone = k.icone;
              return (
                <div key={k.label} style={{ background: "rgba(255,255,255,0.75)", border: "1px solid rgba(255,255,255,0.9)", borderRadius: 12, padding: "12px 14px" }}>
                  <Icone size={16} color={LARANJA} />
                  <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 32, lineHeight: 1.1, marginTop: 6, color: NAVY }}>{k.valor}</div>
                  <div style={{ fontSize: 12, color: CINZA, marginTop: 2 }}>{k.label}</div>
                </div>
              );
            })}
          </div>
          <div style={{ fontFamily: mono, fontSize: 10.5, color: "#7A869C", marginTop: 12 }}>
            Reuniões comerciais: agendas do Outlook (Bianca até 02/12/2026; Gustavo de janeiro a abril). Financeiro: planilha de Análise Financeira 2026 da Regional Sul.
          </div>
        </div>
      </div>

      {/* Parte 1 */}
      <CabecalhoParte numero="01" rotulo="Balanço" titulo="O que fizemos em 2026" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10, marginBottom: 18 }}>
        {AREAS_2026.map((area, i) => {
          const Icone = ICONES_AREA[i % ICONES_AREA.length];
          return (
            <div key={area} style={{ display: "flex", alignItems: "center", gap: 10, background: "#FFFFFF", border: "1px solid #E3E6EC", borderRadius: 12, padding: "12px 14px" }}>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: "#EEF1F5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icone size={17} color={NAVY} />
              </span>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: TINTA, lineHeight: 1.3 }}>{area}</span>
            </div>
          );
        })}
      </div>

      <MetasAno metas={metas} />

      <IndicadorComercial meetings={meetings} />
      <div style={{ margin: "-8px 0 18px", fontSize: 12, color: "#566175", lineHeight: 1.5, background: "#F7F8FB", border: "1px solid #EEF1F5", borderRadius: 10, padding: "10px 14px" }}>
        <b style={{ color: NAVY }}>Como ler os números de eventos.</b> Os {"eventos externos na agenda"} do indicador incluem todos os eventos de que a equipe participou no ano.
        Desses, {EVENTOS_ORGANIZADOS_2026.length} foram organizados pela Regional e {EVENTOS_PARTICIPACAO_2026.length} tiveram participação ativa (detalhados mais abaixo).
        A meta de eventos conta 7: os {EVENTOS_ORGANIZADOS_2026.length} eventos organizados + o Roadshow FIEP.
      </div>

      <Financeiro2026 Cartao={Cartao} metaRealista={437473} />

      <Comparativo2025 Cartao={Cartao} saidas2026={saidas2026} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18, marginBottom: 18 }}>
        <Cartao icone={Sparkles} titulo="Eventos organizados" cor={NAVY} style={{ gridColumn: "1 / -1" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 12 }}>
            {EVENTOS_ORGANIZADOS_2026.map((e) => (
              <div key={e.nome} style={{ background: "linear-gradient(180deg, #F7F9FC 0%, #FFFFFF 100%)", border: "1px solid #E9ECF2", borderRadius: 12, overflow: "hidden" }}>
                {e.foto && (
                  <div style={{ display: "flex", height: 190, gap: 2, background: NAVY }}>
                    <a href={e.foto} target="_blank" rel="noreferrer" title="Abrir a foto" style={{ display: "block", flex: e.fotoExtra ? 1.4 : 1, minWidth: 0, background: e.ajuste === "contain" ? "#EEF1F5" : NAVY }}>
                      <img src={e.foto} alt={e.nome} loading="lazy" style={{ width: "100%", height: "100%", objectFit: e.ajuste || "cover", objectPosition: e.posicao || "center", display: "block" }} />
                    </a>
                    {e.fotoExtra && (
                      <a href={e.fotoExtra} target="_blank" rel="noreferrer" title="Abrir a foto" style={{ display: "block", flex: 1, minWidth: 0 }}>
                        <img src={e.fotoExtra} alt={e.nome} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: e.posicaoExtra || "center", display: "block" }} />
                      </a>
                    )}
                  </div>
                )}
                <div style={{ padding: "10px 12px 12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
                  <div style={{ width: 22, height: 3, background: SAFFRON, borderRadius: 2 }} />
                  {e.data && <span style={{ fontFamily: mono, fontSize: 11.5, color: NAVY, background: "#EEF1F5", borderRadius: 6, padding: "1px 7px" }}>{e.data}</span>}
                </div>
                <div style={{ fontSize: 15.5, fontWeight: 600, color: TINTA, lineHeight: 1.3 }}>{e.nome}</div>
                {e.detalhe && <div style={{ fontSize: 13, color: CINZA, marginTop: 3 }}>{e.detalhe}</div>}
                </div>
              </div>
            ))}
          </div>
        </Cartao>

        <Cartao icone={Mic2} titulo="Eventos com participação ativa" cor={LARANJA} style={{ gridColumn: "1 / -1" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 210px), 1fr))", gap: 12 }}>
            {EVENTOS_PARTICIPACAO_2026.map((e) => (
              <div key={e.nome} style={{ background: "#FFFFFF", border: "1px solid #E9ECF2", borderRadius: 12, overflow: "hidden" }}>
                {e.foto && (
                  <a href={e.foto} target="_blank" rel="noreferrer" title="Abrir a foto" style={{ display: "block", height: 150, background: NAVY }}>
                    <img src={e.foto} alt={e.nome} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: e.posicao || "center", display: "block" }} />
                  </a>
                )}
                <div style={{ padding: "9px 12px 11px" }}>
                  {e.data && <span style={{ fontFamily: mono, fontSize: 11.5, color: LARANJA, background: "#FBF3EA", borderRadius: 6, padding: "1px 7px" }}>{e.data}</span>}
                  <div style={{ fontSize: 14.5, fontWeight: 600, color: TINTA, lineHeight: 1.3, marginTop: 6 }}>{e.nome}</div>
                  {e.detalhe && <div style={{ fontSize: 12.5, color: CINZA, marginTop: 2 }}>{e.detalhe}</div>}
                </div>
              </div>
            ))}
          </div>
        </Cartao>
      </div>

      <Cartao icone={Plane} titulo="Missões organizadas" cor={VERDE}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
          {MISSOES_2026.map((m) => (
            <div key={m.nome} style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #E3E6EC" }}>
              <div style={{ background: `linear-gradient(120deg, ${VERDE} 0%, #13A04E 100%)`, padding: "12px 14px", color: "#FFFFFF", display: "flex", alignItems: "center", gap: 8 }}>
                <Flag size={15} />
                <span style={{ fontWeight: 600, fontSize: 14, flex: 1 }}>{m.nome}</span>
                {m.data && <span style={{ fontFamily: mono, fontSize: 10.5, background: "rgba(255,255,255,0.18)", borderRadius: 6, padding: "1px 7px", whiteSpace: "nowrap" }}>{m.data}</span>}
              </div>
              <div style={{ padding: "10px 14px", fontSize: 12.5, color: m.detalhe ? CINZA : "#A3ABBB", minHeight: 20 }}>
                {m.detalhe || "Destaques a incluir"}
              </div>
            </div>
          ))}
        </div>
      </Cartao>

      {/* Parte 2 */}
      <CabecalhoParte numero="02" rotulo="Para onde vamos" titulo="Projetos 2027 e 2028" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, marginBottom: 18 }}>
        {PROJETOS_2027_2028.map((p) => {
          const Icone = ICONE_TIPO[p.tipo] || Sparkles;
          const cor = COR_TIPO[p.tipo] || NAVY;
          return (
            <div key={p.nome} style={{ background: "#FFFFFF", border: "1px solid #E3E6EC", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", gap: 10, boxShadow: "0 8px 24px -18px rgba(11,37,69,0.25)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ width: 36, height: 36, borderRadius: 10, background: `${cor}14`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icone size={18} color={cor} />
                </span>
                <span style={{ fontFamily: mono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.06em", color: cor }}>{p.tipo}</span>
              </div>
              <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 16.5, color: NAVY, lineHeight: 1.25 }}>{p.nome}</div>
              {/* Só mostra o período quando já está definido; liderança e receita ficam fora por enquanto */}
              {p.periodo && (
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: CINZA, marginTop: "auto", paddingTop: 10, borderTop: "1px solid #F1F3F7" }}>
                  <CalendarDays size={13} color={cor} />
                  <span style={{ fontFamily: mono, fontSize: 11, color: TINTA }}>{p.periodo}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Cartao icone={CalendarDays} titulo="Calendário 2027" subtitulo="O que já está previsto mês a mês. Meses em branco estão livres para novos projetos." cor={NAVY} style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 12, fontSize: 11.5, color: CINZA }}>
          {Object.entries(TIPO_CAL).map(([id, t]) => (
            <span key={id} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: t.cor }} /> {t.label}
            </span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 8 }}>
          {MESES_2027.map((mes, i) => {
            const itens = CALENDARIO_2027.filter((c) => c.mes === i + 1);
            return (
              <div key={mes} style={{ borderRadius: 10, border: `1px solid ${itens.length ? "#D6DAE2" : "#EEF1F5"}`, background: itens.length ? "#FFFFFF" : "#FAFBFC", padding: "10px 10px 12px", minHeight: 96 }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 15, color: itens.length ? NAVY : "#A3ABBB" }}>{mes}</span>
                  {itens.length > 0 && <span style={{ fontFamily: mono, fontSize: 10, color: CINZA }}>{itens.length}</span>}
                </div>
                {itens.length === 0 && <span style={{ fontSize: 11.5, color: "#B8BFCC", fontStyle: "italic" }}>a planejar</span>}
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {itens.map((c) => {
                    const t = TIPO_CAL[c.tipo] || TIPO_CAL.evento;
                    return (
                      <div key={c.nome} style={{ background: `${t.cor}12`, borderLeft: `3px solid ${t.cor}`, borderRadius: "0 6px 6px 0", padding: "5px 8px" }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: TINTA, lineHeight: 1.3 }}>{c.nome}</div>
                        {c.dias && <div style={{ fontFamily: mono, fontSize: 10, color: t.cor, marginTop: 2 }}>{c.dias}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Cartao>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
        <Cartao icone={Building2} titulo="Possíveis associados" subtitulo="Negociações em andamento no HubSpot." cor={NAVY_2}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {POSSIVEIS_ASSOCIADOS.map((a) => {
              const n = negocio(a.empresaPlataforma);
              return (
                <div key={a.nome} style={{ display: "flex", alignItems: "center", gap: 12, border: "1px solid #E9ECF2", borderRadius: 12, padding: "10px 14px" }}>
                  <span style={{ width: 36, height: 36, borderRadius: "50%", background: NAVY, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: serif, fontWeight: 600, fontSize: 16 }}>
                    {a.nome[0]}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: TINTA }}>{a.nome}</div>
                    {a.detalhe && <div style={{ fontSize: 11.5, color: CINZA }}>{a.detalhe}</div>}
                    {n?.data && n.data >= hojeStr && <div style={{ fontFamily: mono, fontSize: 10.5, color: CINZA }}>previsão {n.data.split("-").reverse().join("/")}</div>}
                  </div>
                  {a.valorConfirmar ? <ADefinir texto="valor a confirmar" /> : n ? <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 17, color: VERDE }}>{n.valor || "sem valor"}</span> : <ADefinir texto="sem negócio no HubSpot" />}
                </div>
              );
            })}
          </div>
        </Cartao>

        <Cartao icone={TrendingUp} titulo="Cenários financeiros 2027" subtitulo="Receita prevista por cenário. Valores em preparação." cor={VERDE}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 150 }}>
            {CENARIOS_2027.map((c, i) => {
              const altura = [55, 80, 110][i];
              const cor = ["#8992A6", NAVY_2, VERDE][i];
              return (
                <div key={c.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <ADefinir />
                  <div style={{ width: "100%", height: altura, borderRadius: "10px 10px 4px 4px", background: `repeating-linear-gradient(135deg, ${cor}26 0 8px, ${cor}14 8px 16px)`, border: `1.5px dashed ${cor}` }} />
                  <span style={{ fontWeight: 600, fontSize: 13, color: TINTA }}>{c.nome}</span>
                </div>
              );
            })}
          </div>
        </Cartao>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center", marginTop: 26, fontFamily: mono, fontSize: 10.5, color: "#A3ABBB" }}>
        <MapPin size={12} /> Regional Sul · PR, SC e RS · documento em construção
      </div>
    </div>
  );
}
