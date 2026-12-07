import React from "react";
import { BarChart3, ChevronDown, ChevronUp } from "lucide-react";
import { EXCLUIDAS_DO_INDICADOR, HISTORICO_ATE, HISTORICO_REUNIOES_2026, PADRAO_REUNIAO_INTERNA } from "../data/historicoReunioes2026";

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const MESES_LONGOS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const COR_REUNIAO = "#0B2545";
const COR_EVENTO = "#B8752E";
const mono = "'IBM Plex Mono', monospace";

const normalizar = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Reunião da plataforma (depois do histórico) conta como comercial quando tem participante externo,
// identificado pela empresa entre parênteses, e não é interna nem pessoal.
const EXCLUIDAS = new Set(EXCLUIDAS_DO_INDICADOR.map(normalizar));

// Reuniões internas (equipe, marketing, DIM, Escritório Índia, Compliance, HubSpot, alinhamentos internos etc.)
// e as retiradas a pedido não entram no indicador.
function ehInterna(nome) {
  const n = normalizar(nome);
  return EXCLUIDAS.has(n) || PADRAO_REUNIAO_INTERNA.test(n);
}

function ehComercial(m) {
  const nome = normalizar(m.nome);
  if (!m.data || m.status === "cancelada") return false;
  if (ehInterna(m.nome) || nome.includes("aula bianca") || nome.includes("infusao")) return false;
  if (nome.includes("treinamento cultura indiana")) return false;
  return /\(.+\)/.test(m.participantes || "");
}

function chaveHora(h) {
  const m = /(\d{1,2}):(\d{2})/.exec(h || "");
  return m ? Number(m[1]) * 60 + Number(m[2]) : -1;
}

// Lista única de reuniões comerciais do ano (histórico + reuniões da plataforma), usada no indicador e no Planejamento
export function listaComercial(meetings, ano = 2026) {
    const vistas = new Set();
    const itens = HISTORICO_REUNIOES_2026.filter((h) => !ehInterna(h.nome)).map((h) => ({ ...h, origem: "agenda" }));
    itens.forEach((h) => vistas.add(`${h.data}|${normalizar(h.nome)}`));
    (meetings || []).forEach((m) => {
      if (!m.data || m.data <= HISTORICO_ATE || !m.data.startsWith(String(ano))) return;
      if (!ehComercial(m)) return;
      const chave = `${m.data}|${normalizar(m.nome)}`;
      if (vistas.has(chave)) return;
      vistas.add(chave);
      const gustavo = m.responsavel === "gustavo" || m.responsavel === "ambos" || /gustavo/i.test(m.participantes || "");
      itens.push({ data: m.data, horario: m.horario || "", nome: m.nome, tipo: "reuniao", gustavo, origem: "plataforma" });
    });
    return itens.filter((i) => i.data.startsWith(String(ano)));
}

export function hojeIso() {
  const hoje = new Date();
  return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
}

export default function IndicadorComercial({ meetings, ano = 2026, cartao = false }) {
  const [aberto, setAberto] = React.useState(true);
  const [mesSel, setMesSel] = React.useState(null);

  const lista = React.useMemo(() => listaComercial(meetings, ano), [meetings, ano]);

  const hoje = new Date();
  const hojeStr = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
  const realizadas = lista.filter((i) => i.data <= hojeStr);
  const agendadas = lista.filter((i) => i.data > hojeStr);

  const porMes = MESES.map((_, idx) => {
    const prefixo = `${ano}-${String(idx + 1).padStart(2, "0")}`;
    const doMes = lista.filter((i) => i.data.startsWith(prefixo));
    return {
      idx,
      reunioes: doMes.filter((i) => i.tipo === "reuniao").length,
      eventos: doMes.filter((i) => i.tipo === "evento").length,
      itens: doMes.sort((a, b) => a.data.localeCompare(b.data) || chaveHora(a.horario) - chaveHora(b.horario)),
    };
  });
  const maximo = Math.max(1, ...porMes.map((m) => m.reunioes + m.eventos));

  const totalReunioes = realizadas.filter((i) => i.tipo === "reuniao").length;
  const totalEventos = realizadas.filter((i) => i.tipo === "evento").length;
  const comGustavo = realizadas.filter((i) => i.gustavo).length;
  const mesesAtivos = porMes.filter((m) => m.itens.some((i) => i.data <= hojeStr)).length || 1;
  const melhor = porMes.reduce((a, b) => (b.reunioes > a.reunioes ? b : a), porMes[0]);

  const kpis = [
    { label: "Reuniões comerciais realizadas", valor: totalReunioes, cor: COR_REUNIAO },
    { label: "Eventos externos", valor: totalEventos, cor: COR_EVENTO },
    { label: "Média de reuniões por mês ativo", valor: (totalReunioes / mesesAtivos).toFixed(1).replace(".", ","), cor: "#0E7C3A" },
    { label: "Com o Gustavo", valor: realizadas.length ? `${Math.round((comGustavo / realizadas.length) * 100)}%` : "0%", cor: "#566175" },
  ];

  const sel = mesSel !== null ? porMes[mesSel] : null;

  return (
    <section style={cartao
      ? { background: "#FFFFFF", border: "1px solid #E3E6EC", borderRadius: 14, padding: "18px 20px", marginBottom: 18, boxShadow: "0 1px 2px rgba(11,37,69,0.04), 0 8px 24px -16px rgba(11,37,69,0.18)" }
      : { background: "#FFFFFF", border: "1px solid #E3E6EC", borderRadius: 12, padding: "16px 18px", marginBottom: 22 }}>
      <button
        onClick={() => setAberto(!aberto)}
        style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", background: "transparent", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}
      >
        {cartao ? (
          <span style={{ width: 32, height: 32, borderRadius: 9, background: `${COR_REUNIAO}14`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <BarChart3 size={17} color={COR_REUNIAO} />
          </span>
        ) : <BarChart3 size={18} color={COR_REUNIAO} />}
        <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: cartao ? 17 : 18, color: COR_REUNIAO, margin: 0 }}>
          Indicador comercial {ano}
        </h3>
        <span style={{ fontFamily: mono, fontSize: 11, color: "#8992A6" }}>
          {totalReunioes + totalEventos} realizadas{agendadas.length ? ` · ${agendadas.length} agendadas` : ""}
        </span>
        <span style={{ marginLeft: "auto", color: "#8992A6" }}>{aberto ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</span>
      </button>

      {aberto && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10, margin: "14px 0 18px" }}>
            {kpis.map((k) => (
              <div key={k.label} style={{ border: "1px solid #EEF1F5", borderTop: `3px solid ${k.cor}`, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 24, color: "#1B2438", lineHeight: 1.1 }}>{k.valor}</div>
                <div style={{ fontSize: 11.5, color: "#566175", marginTop: 4 }}>{k.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8, fontSize: 11.5, color: "#566175" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: COR_REUNIAO }} /> Reuniões com empresas e instituições</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: COR_EVENTO }} /> Eventos</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 150, padding: "18px 0 0", borderBottom: "1px solid #D6DAE2" }}>
            {porMes.map((m) => {
              const total = m.reunioes + m.eventos;
              const ativo = mesSel === m.idx;
              return (
                <button
                  key={m.idx}
                  onClick={() => setMesSel(ativo ? null : m.idx)}
                  title={`${MESES_LONGOS[m.idx]}: ${m.reunioes} reuniões, ${m.eventos} eventos`}
                  style={{
                    flex: 1, minWidth: 0, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "stretch",
                    background: ativo ? "#F1F3F7" : "transparent", border: "none", borderRadius: "6px 6px 0 0", padding: "0 3px", cursor: total ? "pointer" : "default",
                  }}
                >
                  <span style={{ fontFamily: mono, fontSize: 11, color: "#1B2438", textAlign: "center", marginBottom: 3 }}>{total || ""}</span>
                  {m.eventos > 0 && <span style={{ height: `${(m.eventos / maximo) * 110}px`, background: COR_EVENTO, borderRadius: m.reunioes ? "4px 4px 0 0" : 4 }} />}
                  {m.reunioes > 0 && <span style={{ height: `${(m.reunioes / maximo) * 110}px`, background: COR_REUNIAO, borderRadius: m.eventos ? 0 : "4px 4px 0 0" }} />}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            {porMes.map((m) => (
              <span key={m.idx} style={{ flex: 1, textAlign: "center", fontFamily: mono, fontSize: 10.5, color: mesSel === m.idx ? COR_REUNIAO : "#8992A6", fontWeight: mesSel === m.idx ? 600 : 400 }}>
                {MESES[m.idx]}
              </span>
            ))}
          </div>

          <p style={{ fontSize: 11.5, color: "#8992A6", margin: "12px 0 0", lineHeight: 1.5 }}>
            Clique em um mês para ver a lista. Melhor mês em reuniões: {MESES_LONGOS[melhor.idx]} ({melhor.reunioes}).
            Fonte: agenda do Outlook da Bianca até {HISTORICO_ATE.split("-").reverse().join("/")}, prints da agenda do Gustavo (janeiro a abril) e, depois disso, as reuniões da plataforma com participante externo.
            Reuniões fora da agenda (WhatsApp, presenciais sem convite) não entram.
          </p>

          {sel && (
            <div style={{ marginTop: 14, borderTop: "1px solid #EEF1F5", paddingTop: 12 }}>
              <h4 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 15, color: COR_REUNIAO, margin: "0 0 8px" }}>
                {MESES_LONGOS[sel.idx][0].toUpperCase() + MESES_LONGOS[sel.idx].slice(1)}: {sel.reunioes} reuniões e {sel.eventos} eventos
              </h4>
              {sel.itens.length === 0 && <span style={{ fontSize: 12.5, color: "#A3ABBB", fontStyle: "italic" }}>Nenhuma reunião comercial registrada.</span>}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {sel.itens.map((i, n) => (
                  <div key={`${i.data}-${n}`} style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 12.5, padding: "4px 0", borderBottom: "1px dashed #EEF1F5" }}>
                    <span style={{ fontFamily: mono, fontSize: 11, color: "#566175", width: 84, flexShrink: 0 }}>
                      {i.data.slice(8, 10)}/{i.data.slice(5, 7)} {i.horario !== "Dia inteiro" ? i.horario.slice(0, 5) : ""}
                    </span>
                    <span style={{ width: 8, height: 8, borderRadius: 2, flexShrink: 0, background: i.tipo === "evento" ? COR_EVENTO : COR_REUNIAO, alignSelf: "center" }} />
                    <span style={{ color: "#1B2438", flex: 1, minWidth: 0 }}>{i.nome}</span>
                    {i.gustavo && <span style={{ fontFamily: mono, fontSize: 10, color: "#566175", background: "#EEF1F5", borderRadius: 10, padding: "1px 7px" }}>Gustavo</span>}
                    {i.data > hojeStr && <span style={{ fontFamily: mono, fontSize: 10, color: "#0E7C3A" }}>agendada</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
