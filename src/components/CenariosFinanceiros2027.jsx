import React from "react";
import { Target, Plane, ListChecks, MessageSquareQuote, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { CENARIOS_FINANCEIROS_2027 as C, FINANCEIRO_2026 as F } from "../data/planejamento2027";

// Cenários financeiros 2027 (Realista, Neutro, Otimista), comparados ao faturamento de 2025 e 2026.
// Faturamento sem considerar repasses. Missões em USD, convertidas pelo câmbio de referência.

const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const CLARO = "#8992A6";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

// Mesma paleta do balanço financeiro 2026
const AZUL = "#2F6FB0"; // associações
const VERDE = "#2E9E7A"; // serviços, patrocínios e missões
const PILOTO = "#E0561B";
const POSITIVO = "#0E7C3A";
const NEGATIVO = "#C1502E";
const COR_CENARIO = { realista: "#8992A6", neutro: NAVY, otimista: POSITIVO };

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const num = (v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
const usd = (v) => `USD ${num(v)}`;
const mil = (v) => `R$ ${num(Math.round(v / 1000))} mil`;
const pct = (v) => `${v >= 0 ? "+" : ""}${Math.round(v * 100)}%`;

const H25 = F.comparativo[2025];
const H26 = F.comparativo[2026];

const CEN = C.cenarios.map((c, i) => {
  const assoc = C.componentes.filter((k) => k.grupo === "assoc").reduce((s, k) => s + k.valores[i], 0);
  const serv = C.componentes.filter((k) => k.grupo === "serv").reduce((s, k) => s + k.valores[i], 0);
  const pessoas = C.missoes.reduce((s, m) => s + m.pessoas[i], 0);
  const missoesUsd = pessoas * C.precoMissaoUsd;
  const subtotal = assoc + serv;
  const total = C.totais ? C.totais[i] : subtotal + Math.round(missoesUsd * C.cambio);
  const missoesBrl = total - subtotal;
  return { ...c, i, assoc, serv, subtotal, pessoas, missoesUsd, missoesBrl, total, variacao: (total - H26.total) / H26.total };
});

const ENCAMINHADOS = C.componentes
  .filter((k) => ["Renovação Potencial", "Zoho + Nano Feed"].includes(k.nome))
  .reduce((s, k) => s + k.valores[1], 0);

function Variacao({ valor }) {
  const sobe = valor >= 0;
  const Icone = sobe ? TrendingUp : TrendingDown;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: sobe ? POSITIVO : NEGATIVO, background: sobe ? "#EAF5EE" : "#FDF2F0", borderRadius: 20, padding: "2px 9px", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
      <Icone size={13} /> {pct(valor)} sobre 2026
    </span>
  );
}

function Bloco({ icone: Icone, titulo, subtitulo, children, style }) {
  return (
    <div style={{ border: "1px solid #E9ECF2", borderRadius: 14, padding: "14px 16px", background: "#FFFFFF", minWidth: 0, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {Icone && <Icone size={15} color={CINZA} />}
        <h5 style={{ fontFamily: serif, fontWeight: 600, fontSize: 15, color: NAVY, margin: 0 }}>{titulo}</h5>
      </div>
      {subtitulo && <p style={{ textAlign: "justify", hyphens: "auto", fontSize: 12, color: CINZA, margin: "3px 0 0" }}>{subtitulo}</p>}
      <div style={{ marginTop: 12 }}>{children}</div>
    </div>
  );
}

function CartaoCenario({ c }) {
  const cor = COR_CENARIO[c.id];
  return (
    <div style={{ borderRadius: 14, border: "1px solid #E3E6EC", borderTop: `4px solid ${cor}`, background: c.id === "neutro" ? "linear-gradient(135deg, #EEF3FA 0%, #E3EBF5 100%)" : "#FFFFFF", padding: "14px 16px", minWidth: 0 }}>
      <div style={{ fontFamily: mono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.08em", color: cor === NAVY ? NAVY : cor, fontWeight: 600 }}>Cenário {c.nome}</div>
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 27, color: NAVY, lineHeight: 1.15, marginTop: 6, whiteSpace: "nowrap" }}>{brl(c.total)}</div>
      <div style={{ marginTop: 6 }}><Variacao valor={c.variacao} /></div>
      <div style={{ display: "grid", gap: 3, marginTop: 10, fontSize: 12, color: CINZA }}>
        <span>Subtotal em R$: <b style={{ color: TINTA }}>{brl(c.subtotal)}</b></span>
        <span>Missões: <b style={{ color: TINTA }}>{usd(c.missoesUsd)}</b> ({c.pessoas} pessoas, {brl(c.missoesBrl)})</span>
        <span>Saídas da base: <b style={{ color: TINTA }}>{Math.round(c.saidas * 100)}%</b></span>
      </div>
    </div>
  );
}

// Barras horizontais: histórico e cenários na mesma escala, divididos em associações e demais receitas
function Comparacao() {
  const linhas = [
    { nome: "2025", tipo: "real", assoc: H25.associacoes, outros: H25.servicos, total: H25.total },
    { nome: "2026", tipo: "real", assoc: H26.associacoes, outros: H26.servicos, total: H26.total },
    ...CEN.map((c) => ({ nome: `2027 ${c.nome}`, tipo: c.id, assoc: c.assoc, outros: c.serv + c.missoesBrl, total: c.total })),
  ];
  const topo = Math.ceil(Math.max(...linhas.map((l) => l.total)) / 100000) * 100000;
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 11.5, color: CINZA, marginBottom: 12 }}>
        {[[AZUL, "Associações"], [VERDE, "Serviços, patrocínios e missões"]].map(([cor, r]) => (
          <span key={r} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: cor }} /> {r}</span>
        ))}
      </div>
      <div style={{ display: "grid", gap: 9 }}>
        {linhas.map((l) => {
          const cenario = l.tipo !== "real";
          return (
            <div key={l.nome} title={`${l.nome}: ${brl(l.total)} (associações ${brl(l.assoc)}; serviços, patrocínios e missões ${brl(l.outros)})`}
              style={{ display: "grid", gridTemplateColumns: "minmax(96px, 130px) 1fr", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: cenario ? 600 : 500, color: cenario ? TINTA : CINZA }}>{l.nome}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <div style={{ display: "flex", height: 20, width: `${(l.total / topo) * 100}%`, gap: 2, opacity: cenario ? 1 : 0.55 }}>
                  <div style={{ flex: l.assoc, background: AZUL, borderRadius: "4px 0 0 4px" }} />
                  <div style={{ flex: l.outros, background: VERDE, borderRadius: "0 4px 4px 0" }} />
                </div>
                <span style={{ fontFamily: mono, fontSize: 11, color: TINTA, whiteSpace: "nowrap" }}>{mil(l.total)}</span>
              </div>
            </div>
          );
        })}
      </div>
      <p style={{ fontSize: 11.5, color: CLARO, margin: "10px 0 0" }}>Barras de 2025 e 2026 (realizado) em tom mais claro. Mesma escala para todos.</p>
    </div>
  );
}

const th = { fontFamily: mono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.06em", color: CLARO, fontWeight: 500, padding: "6px 8px", textAlign: "right", whiteSpace: "nowrap" };
const td = { padding: "7px 8px", textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", color: TINTA };
const tdNome = { ...td, textAlign: "left", whiteSpace: "normal", color: TINTA };

function CabecalhoTabela({ primeira }) {
  return (
    <thead>
      <tr style={{ borderBottom: `2px solid ${NAVY}` }}>
        <th style={{ ...th, textAlign: "left" }}>{primeira}</th>
        {CEN.map((c) => <th key={c.id} style={{ ...th, color: COR_CENARIO[c.id] === NAVY ? NAVY : COR_CENARIO[c.id], fontWeight: 600 }}>{c.nome}</th>)}
      </tr>
    </thead>
  );
}

function Tabelas() {
  const linhaTotal = { borderTop: "1px solid #C9CFDA", fontWeight: 600 };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 14 }}>
      <Bloco icone={ListChecks} titulo="Componentes do faturamento (R$)">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <CabecalhoTabela primeira="Componente" />
            <tbody>
              {C.componentes.map((k) => (
                <tr key={k.nome} style={{ borderBottom: "1px solid #EEF1F5" }}>
                  <td style={tdNome}>{k.nome}</td>
                  {k.valores.map((v, i) => <td key={i} style={{ ...td, color: v ? TINTA : CLARO }}>{num(v)}</td>)}
                </tr>
              ))}
              <tr style={linhaTotal}>
                <td style={{ ...tdNome, fontWeight: 600 }}>Subtotal em R$</td>
                {CEN.map((c) => <td key={c.id} style={{ ...td, fontWeight: 600 }}>{num(c.subtotal)}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </Bloco>
      <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
        <Bloco icone={Plane} titulo="Missões (USD)" subtitulo={`Pessoas por missão, a ${usd(C.precoMissaoUsd)} por pessoa.`}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
              <CabecalhoTabela primeira="Missão" />
              <tbody>
                {C.missoes.map((m) => (
                  <tr key={m.nome} style={{ borderBottom: "1px solid #EEF1F5" }}>
                    <td style={tdNome}>{m.nome}</td>
                    {m.pessoas.map((p, i) => <td key={i} style={td}>{p} {p === 1 ? "pessoa" : "pessoas"}</td>)}
                  </tr>
                ))}
                <tr style={linhaTotal}>
                  <td style={{ ...tdNome, fontWeight: 600 }}>Total</td>
                  {CEN.map((c) => <td key={c.id} style={{ ...td, fontWeight: 600 }}>{usd(c.missoesUsd)}</td>)}
                </tr>
                <tr>
                  <td style={{ ...tdNome, color: CINZA }}>Em R$</td>
                  {CEN.map((c) => <td key={c.id} style={{ ...td, color: CINZA }}>{num(c.missoesBrl)}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </Bloco>
        <Bloco icone={Target} titulo="Total consolidado">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
              <CabecalhoTabela primeira="" />
              <tbody>
                <tr style={{ borderBottom: "1px solid #EEF1F5" }}>
                  <td style={{ ...tdNome, fontWeight: 600 }}>Total (R$)</td>
                  {CEN.map((c) => <td key={c.id} style={{ ...td, fontFamily: serif, fontWeight: 600, fontSize: 14, color: NAVY }}>{num(c.total)}</td>)}
                </tr>
                <tr>
                  <td style={tdNome}>Variação sobre 2026</td>
                  {CEN.map((c) => <td key={c.id} style={{ ...td, fontWeight: 600, color: c.variacao >= 0 ? POSITIVO : NEGATIVO }}>{pct(c.variacao)}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </Bloco>
      </div>
    </div>
  );
}

export default function CenariosFinanceiros2027({ Cartao }) {
  return (
    <Cartao icone={Target} titulo="Cenários financeiros 2027" subtitulo="Objetivos financeiros: três cenários de faturamento, sem considerar repasses, comparados a 2025 e 2026." cor={NAVY} style={{ marginBottom: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: 12 }}>
        {CEN.map((c) => <CartaoCenario key={c.id} c={c} />)}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "14px 0" }}>
        {C.premissas.map((p) => (
          <span key={p} style={{ fontSize: 11.5, color: CINZA, background: "#F7F8FB", border: "1px solid #EEF1F5", borderRadius: 20, padding: "3px 11px" }}>{p}</span>
        ))}
      </div>

      <Bloco icone={TrendingUp} titulo="Referência histórica e cenários" subtitulo={`2025: ${brl(H25.total)} (associações ${brl(H25.associacoes)}; serviços ${brl(H25.servicos)}). 2026: ${brl(Math.round(H26.total))} (associações ${brl(Math.round(H26.associacoes))}; serviços ${brl(Math.round(H26.servicos))}).`} style={{ marginBottom: 14 }}>
        <Comparacao />
      </Bloco>

      <Tabelas />

      <Bloco icone={MessageSquareQuote} titulo="Mensagens principais" style={{ marginTop: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 190px), 1fr))", gap: 10 }}>
          {C.mensagens.map((m) => (
            <div key={m.cenario} style={{ borderLeft: `3px solid ${COR_CENARIO[m.cenario]}`, background: "#F7F8FB", borderRadius: "0 10px 10px 0", padding: "10px 12px" }}>
              <div style={{ fontFamily: mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: CLARO, marginBottom: 4 }}>{C.cenarios.find((c) => c.id === m.cenario).nome}</div>
              <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 13, color: TINTA, lineHeight: 1.5 }}>{m.texto.replace("{encaminhados}", mil(ENCAMINHADOS))}</div>
            </div>
          ))}
          <div style={{ borderLeft: `3px solid ${PILOTO}`, background: "#FDEEE6", borderRadius: "0 10px 10px 0", padding: "10px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: PILOTO, marginBottom: 4, fontWeight: 600 }}>
              <Sparkles size={11} /> Potencial adicional
            </div>
            <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 13, color: TINTA, lineHeight: 1.5 }}>{C.potencialAdicional}</div>
          </div>
        </div>
      </Bloco>
    </Cartao>
  );
}
