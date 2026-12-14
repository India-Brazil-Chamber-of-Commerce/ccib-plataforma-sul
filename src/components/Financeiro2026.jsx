import React from "react";
import { Wallet, TrendingUp, TrendingDown, Sparkles, MapPin, Receipt, Repeat, Plane, Briefcase, Award } from "lucide-react";
import { FINANCEIRO_2026 as F, IMPACTO_FATURAMENTO as IMP } from "../data/planejamento2027";

// Painel do balanço financeiro de 2026 (planilha "Análise Financeira 2026 - Regional Sul").
// Gráficos feitos com HTML/CSS, no mesmo estilo do Indicador comercial. Sem dupla escala: cada medida tem seu gráfico.

const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const CLARO = "#8992A6";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

// Paleta categórica validada (ordem fixa): associações, missões, patrocínios, serviços em geral
const AZUL = "#2F6FB0";
const LARANJA = "#D9822B";
const ROXO = "#7A5CC2";
const VERDE = "#2E9E7A";
const AZUL_2025 = "#B7C7DD";
const POSITIVO = "#0E7C3A";
const NEGATIVO = "#C1502E";
const DESPESA = "#B8752E";

const brl = (v, casas = 0) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: casas, maximumFractionDigits: casas });
const mil = (v) => `R$ ${(v / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mil`;
const pct = (v, casas = 0) => `${(v * 100).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;
const variacao = (a, b) => (b - a) / a;

function Delta({ valor, grande }) {
  const sobe = valor >= 0;
  const Icone = sobe ? TrendingUp : TrendingDown;
  const cor = sobe ? POSITIVO : NEGATIVO;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: cor, background: sobe ? "#EAF5EE" : "#FDF2F0", borderRadius: 20, padding: grande ? "3px 10px" : "1px 8px", fontSize: grande ? 12.5 : 11.5, fontWeight: 600, whiteSpace: "nowrap" }}>
      <Icone size={grande ? 14 : 12} /> {sobe ? "+" : ""}{pct(valor, 1)}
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

function Legenda({ itens }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 11.5, color: CINZA }}>
      {itens.map(([cor, rotulo]) => (
        <span key={rotulo} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 3, background: cor }} /> {rotulo}
        </span>
      ))}
    </div>
  );
}

function Kpi({ rotulo, valor, detalhe, extra, destaque }) {
  return (
    <div style={{ borderRadius: 14, padding: "14px 16px", background: destaque ? "linear-gradient(135deg, #EEF3FA 0%, #E3EBF5 100%)" : "#F7F8FB", border: destaque ? "1px solid #D5E0EE" : "1px solid #EEF1F5", minWidth: 0 }}>
      <div style={{ fontFamily: mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: CLARO }}>{rotulo}</div>
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 23, color: NAVY, lineHeight: 1.15, marginTop: 4, whiteSpace: "nowrap" }}>{valor}</div>
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6, marginTop: 6, fontSize: 12, color: CINZA }}>
        {extra}{detalhe}
      </div>
    </div>
  );
}

// Faturamento mensal com a parte de repasse em destaque (barras empilhadas, um só eixo em R$)
function GraficoMensal() {
  const [ativo, setAtivo] = React.useState(null);
  const max = Math.max(...F.mensal.map((m) => m.faturamento));
  const topo = Math.ceil(max / 10000) * 10000;
  const maior = F.mensal.reduce((a, b) => (b.faturamento > a.faturamento ? b : a));
  const altura = 190;
  const linhas = [0, 0.25, 0.5, 0.75, 1].map((f) => f * topo);
  const sel = ativo != null ? F.mensal[ativo] : null;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
        <Legenda itens={[[AZUL, "Faturamento"], [LARANJA, "Repasse à Regional (parte do faturamento)"]]} />
        <div style={{ fontSize: 12, color: TINTA, minHeight: 18 }} aria-live="polite">
          {sel ? (
            <span><b>{sel.mes}</b>: {brl(sel.faturamento)} faturados · repasse {brl(sel.repasse)} ({pct(sel.repasse / sel.faturamento)})</span>
          ) : (
            <span style={{ color: CLARO }}>Passe o mouse em um mês para ver os valores</span>
          )}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "44px 1fr", gap: 6 }}>
        <div style={{ position: "relative", height: altura }}>
          {linhas.map((v) => (
            <span key={v} style={{ position: "absolute", right: 0, bottom: (v / topo) * altura - 6, fontFamily: mono, fontSize: 10, color: CLARO }}>{v === 0 ? "0" : `${v / 1000}k`}</span>
          ))}
        </div>
        <div style={{ position: "relative", height: altura }}>
          {linhas.map((v) => (
            <div key={v} style={{ position: "absolute", left: 0, right: 0, bottom: (v / topo) * altura, borderTop: v === 0 ? "1px solid #C9CFDA" : "1px dashed #EEF1F5" }} />
          ))}
          <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 6, alignItems: "end" }}>
            {F.mensal.map((m, i) => {
              const h = (m.faturamento / topo) * altura;
              const hr = (m.repasse / topo) * altura;
              const destaque = m === maior;
              return (
                <div key={m.mes} onMouseEnter={() => setAtivo(i)} onMouseLeave={() => setAtivo(null)} onFocus={() => setAtivo(i)} onBlur={() => setAtivo(null)} tabIndex={0}
                  title={`${m.mes}: ${brl(m.faturamento)} (repasse ${brl(m.repasse)})`}
                  style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", cursor: "default", outline: "none", position: "relative" }}>
                  {destaque && (
                    <span style={{ position: "absolute", bottom: h + 6, fontFamily: mono, fontSize: 10.5, fontWeight: 600, color: TINTA, whiteSpace: "nowrap" }}>{mil(m.faturamento).replace("R$ ", "")}</span>
                  )}
                  <div style={{ width: "min(100%, 34px)", height: h, display: "flex", flexDirection: "column", gap: 2, opacity: ativo == null || ativo === i ? 1 : 0.45, transition: "opacity .15s" }}>
                    <div style={{ flex: 1, background: AZUL, borderRadius: "4px 4px 0 0" }} />
                    <div style={{ height: Math.max(hr - 2, 2), background: LARANJA }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "44px 1fr", gap: 6, marginTop: 6 }}>
        <span />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 6 }}>
          {F.mensal.map((m, i) => (
            <span key={m.mes} style={{ textAlign: "center", fontFamily: mono, fontSize: 10.5, color: ativo === i ? NAVY : CLARO, fontWeight: ativo === i ? 600 : 400 }}>{m.mes}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Pares 2025 x 2026 em barras horizontais (mesma escala dentro de cada gráfico)
function Comparativo({ linhas, escala }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Legenda itens={[[AZUL_2025, "2025"], [AZUL, "2026"]]} />
      {linhas.map((l) => {
        const d = variacao(l.a, l.b);
        return (
          <div key={l.rotulo}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 5 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: TINTA }}>{l.rotulo}</span>
              <Delta valor={d} />
            </div>
            {[[l.a, AZUL_2025, "2025"], [l.b, AZUL, "2026"]].map(([v, cor, ano]) => (
              <div key={ano} style={{ display: "grid", gridTemplateColumns: "1fr 92px", alignItems: "center", gap: 8, marginTop: 3 }} title={`${l.rotulo} ${ano}: ${brl(v)}`}>
                <div style={{ height: 12, background: "#F1F3F7", borderRadius: 4 }}>
                  <div style={{ width: `${(v / escala) * 100}%`, height: "100%", background: cor, borderRadius: 4 }} />
                </div>
                <span style={{ fontFamily: mono, fontSize: 11, color: ano === "2026" ? TINTA : CLARO, textAlign: "right" }}>{mil(v).replace("R$ ", "")}</span>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Composicao() {
  const somar = (l) => l.reduce((s, x) => s + x.valor, 0);
  const partes = [
    { rotulo: "Associações", valor: F.comparativo[2026].associacoes, cor: AZUL, icone: Award },
    { rotulo: "Missões", valor: somar(F.missoes), cor: LARANJA, icone: Plane },
    { rotulo: "Patrocínios", valor: somar(F.patrocinios), cor: ROXO, icone: Sparkles },
    { rotulo: "Serviços em geral", valor: somar(F.servicosGerais), cor: VERDE, icone: Briefcase },
  ];
  const total = partes.reduce((s, p) => s + p.valor, 0);
  return (
    <div>
      <div style={{ display: "flex", height: 26, gap: 2, borderRadius: 6, overflow: "hidden" }}>
        {partes.map((p) => (
          <div key={p.rotulo} title={`${p.rotulo}: ${brl(p.valor)} (${pct(p.valor / total, 1)})`} style={{ width: `${(p.valor / total) * 100}%`, background: p.cor }} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: 10, marginTop: 12 }}>
        {partes.map((p) => {
          const Icone = p.icone;
          return (
            <div key={p.rotulo} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span style={{ width: 4, alignSelf: "stretch", borderRadius: 2, background: p.cor, flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: CINZA }}><Icone size={13} /> {p.rotulo}</div>
                <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 17, color: NAVY }}>{mil(p.valor)}</div>
                <div style={{ fontFamily: mono, fontSize: 11, color: CLARO }}>{pct(p.valor / total, 1)} do total</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Recorrencia() {
  const total = F.recorrentes + F.naoRecorrentes;
  const pr = F.recorrentes / total;
  return (
    <div>
      <div style={{ display: "flex", height: 26, gap: 2, borderRadius: 6, overflow: "hidden" }}>
        <div title={`Recorrentes: ${brl(F.recorrentes)}`} style={{ width: `${pr * 100}%`, background: AZUL }} />
        <div title={`Não recorrentes: ${brl(F.naoRecorrentes)}`} style={{ flex: 1, background: LARANJA }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: CINZA }}><span style={{ width: 10, height: 10, borderRadius: 3, background: AZUL }} />Recorrentes</div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 20, color: NAVY }}>{pct(pr)}</div>
          <div style={{ fontFamily: mono, fontSize: 11, color: CLARO }}>{mil(F.recorrentes)}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, fontSize: 12, color: CINZA }}><span style={{ width: 10, height: 10, borderRadius: 3, background: LARANJA }} />Não recorrentes</div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 20, color: NAVY }}>{pct(1 - pr)}</div>
          <div style={{ fontFamily: mono, fontSize: 11, color: CLARO }}>{mil(F.naoRecorrentes)}</div>
        </div>
      </div>
    </div>
  );
}

const STATUS_IMP = {
  nao_renovou: { rotulo: "Não renovou", cor: "#C1502E", fundo: "#FDF2F0" },
  em_renovacao: { rotulo: "Em renovação", cor: "#9A5B12", fundo: "#FCF3E6" },
  negociando: { rotulo: "Negociando", cor: "#2F6FB0", fundo: "#EBF2FA" },
};

function ListaImpacto({ titulo, subtitulo, itens, corBarra, max }) {
  const total = itens.reduce((t, i) => t + i.valor, 0);
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontWeight: 600, fontSize: 13.5, color: NAVY }}>{titulo}</div>
      <div style={{ fontSize: 12, color: CINZA, marginBottom: 10 }}>{subtitulo}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {itens.map((i) => {
          const st = STATUS_IMP[i.status];
          return (
            <div key={i.nome} title={`${i.nome}: ${brl(i.valor, 2)} (${st.rotulo})`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: TINTA, fontWeight: 600 }}>{i.nome}</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: st.cor, background: st.fundo, borderRadius: 20, padding: "1px 8px", whiteSpace: "nowrap" }}>{st.rotulo}</span>
                  <span style={{ fontFamily: mono, fontSize: 11.5, color: TINTA, whiteSpace: "nowrap" }}>{brl(i.valor, 2)}</span>
                </span>
              </div>
              <div style={{ height: 10, background: "#F1F3F7", borderRadius: 4 }}>
                <div style={{ width: `${(i.valor / max) * 100}%`, height: "100%", background: i.status === "em_renovacao" ? "#D9822B" : corBarra, borderRadius: 4 }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #EEF1F5", paddingTop: 8, marginTop: 10, fontSize: 13, fontWeight: 600, color: NAVY }}>
        <span>Total</span><span style={{ fontFamily: mono }}>{brl(total, 2)}</span>
      </div>
    </div>
  );
}

function ImpactoAssociacoes() {
  const perda = IMP.perdas.reduce((t, i) => t + i.valor, 0);
  const entrada = IMP.entradas.reduce((t, i) => t + i.valor, 0);
  const max = Math.max(...IMP.perdas.map((i) => i.valor), ...IMP.entradas.map((i) => i.valor));
  const cobre = entrada / perda;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 24 }}>
        <ListaImpacto titulo="O que trouxe maior impacto" subtitulo="Associados que não renovaram ou estão em renovação." itens={IMP.perdas} corBarra="#C1502E" max={max} />
        <ListaImpacto titulo="Novas entradas que podem compensar" subtitulo="Total ou parcialmente. Negociações em andamento." itens={IMP.entradas} corBarra={AZUL} max={max} />
      </div>
      <div style={{ marginTop: 16, background: "#F7F8FB", border: "1px solid #EEF1F5", borderRadius: 12, padding: "12px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, fontSize: 12.5, color: TINTA, marginBottom: 8 }}>
          <span>As novas entradas em negociação cobrem <b>{pct(cobre)}</b> do impacto</span>
          <span style={{ color: CINZA }}>Diferença: <b style={{ color: TINTA }}>{brl(perda - entrada, 2)}</b></span>
        </div>
        <div style={{ position: "relative", height: 16, background: "#FBE9E4", borderRadius: 5, overflow: "hidden" }} title={`Impacto ${brl(perda, 2)} · novas entradas ${brl(entrada, 2)}`}>
          <div style={{ width: `${cobre * 100}%`, height: "100%", background: AZUL, borderRadius: 5 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 11, color: CLARO, marginTop: 5 }}>
          <span>Novas entradas: {mil(entrada)}</span><span>Impacto: {mil(perda)}</span>
        </div>
      </div>
    </div>
  );
}

function Resultado({ saldo }) {
  const linhas = [
    { rotulo: "Repasse à Regional", valor: F.totalRepasse, cor: AZUL, sinal: "" },
    { rotulo: "Despesas da Regional", valor: F.totalDespesas, cor: DESPESA, sinal: "−" },
    { rotulo: "Saldo da Regional", valor: saldo, cor: POSITIVO, sinal: "=" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {linhas.map((l) => (
        <div key={l.rotulo} style={{ display: "grid", gridTemplateColumns: "minmax(80px, 165px) 1fr 70px", alignItems: "center", gap: 10 }} title={`${l.rotulo}: ${brl(l.valor, 2)}`}>
          <span style={{ fontSize: 12.5, color: TINTA, fontWeight: l.rotulo === "Saldo" ? 600 : 400 }}>{l.sinal ? `${l.sinal} ` : ""}{l.rotulo}</span>
          <div style={{ height: 14, background: "#F1F3F7", borderRadius: 4 }}>
            <div style={{ width: `${(l.valor / F.totalRepasse) * 100}%`, height: "100%", background: l.cor, borderRadius: 4 }} />
          </div>
          <span style={{ fontFamily: mono, fontSize: 11.5, color: TINTA, textAlign: "right", fontWeight: l.rotulo === "Saldo" ? 600 : 400 }}>{mil(l.valor).replace("R$ ", "")}</span>
        </div>
      ))}
      <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 12.5, color: TINTA, lineHeight: 1.45, background: "#EAF5EE", borderRadius: 10, padding: "9px 12px", marginTop: 2 }}>
        A Regional fechou 2026 com <b>{brl(saldo, 2)}</b> de saldo positivo: as despesas consumiram {pct(F.totalDespesas / F.totalRepasse)} do repasse.
      </div>
    </div>
  );
}

function Despesas() {
  const itens = [...F.despesasFixas.map((d) => ({ ...d, nome: `${d.nome} (fixa)` })), ...F.despesasEventos].sort((a, b) => b.valor - a.valor);
  const max = itens[0].valor;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      {itens.map((d) => (
        <div key={d.nome} style={{ display: "grid", gridTemplateColumns: "minmax(80px, 150px) 1fr 78px", alignItems: "center", gap: 10 }} title={`${d.nome}: ${brl(d.valor, 2)}`}>
          <span style={{ fontSize: 12.5, color: TINTA, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.nome}</span>
          <div style={{ height: 12, background: "#F7F2EC", borderRadius: 4 }}>
            <div style={{ width: `${(d.valor / max) * 100}%`, height: "100%", background: DESPESA, borderRadius: 4 }} />
          </div>
          <span style={{ fontFamily: mono, fontSize: 11, color: TINTA, textAlign: "right" }}>{brl(d.valor)}</span>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #EEF1F5", paddingTop: 8, marginTop: 2, fontSize: 13, fontWeight: 600, color: NAVY }}>
        <span>Total de despesas da Regional</span><span style={{ fontFamily: mono }}>{brl(F.totalDespesas, 2)}</span>
      </div>
    </div>
  );
}

export default function Financeiro2026({ Cartao, metaRealista }) {
  const c25 = F.comparativo[2025];
  const c26 = F.comparativo[2026];
  const pctRepasse = F.totalRepasse / F.total;
  const saldo = F.totalRepasse - F.totalDespesas;
  const maiorMes = F.mensal.reduce((a, b) => (b.faturamento > a.faturamento ? b : a));
  const rs = F.estados.find((e) => e.uf === "RS");
  const destaques = [
    { icone: Briefcase, cor: VERDE, titulo: `Serviços quase triplicaram`, texto: `De ${mil(c25.servicos)} em 2025 para ${mil(c26.servicos)} em 2026 (${"+" + pct(variacao(c25.servicos, c26.servicos))}), com missões, patrocínio e serviços avulsos.` },
    { icone: MapPin, cor: AZUL, titulo: "RS foi o estado que mais cresceu", texto: `Rio Grande do Sul subiu ${pct(variacao(rs.v2025, rs.v2026), 1)}.` },
    { icone: TrendingUp, cor: LARANJA, titulo: "Fechamento forte", texto: `Novembro foi o maior mês do ano, com ${mil(maiorMes.faturamento)} faturados.` },
    { icone: Wallet, cor: POSITIVO, titulo: "Saldo positivo", texto: `Com ${mil(F.totalRepasse)} de repasse à Regional e ${mil(F.totalDespesas)} de despesas, a Regional fechou o ano com ${mil(saldo)} de saldo.` },
    { icone: Award, cor: ROXO, titulo: "Patrocínio do Alexander Advogados", texto: `Um dos pontos altos do ano: patrocínio de ${mil(F.patrocinios[0].valor)} no FNI SC, em Florianópolis.` },
  ];
  return (
    <Cartao icone={Wallet} titulo="Financeiro 2026" subtitulo="Balanço da planilha de Análise Financeira 2026 da Regional Sul. Valores realizados de janeiro a dezembro, em reais." cor="#B8752E" style={{ marginBottom: 18 }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: 10 }}>
        <Kpi destaque rotulo="Faturamento total" valor={mil(F.total)} extra={<Delta valor={variacao(c25.total, c26.total)} />} detalhe={<span>vs. {mil(c25.total)} em 2025</span>} />
        <Kpi rotulo="Faturamento de serviços" valor={mil(c26.servicos)} extra={<Delta valor={variacao(c25.servicos, c26.servicos)} />} detalhe={<span>vs. 2025 (já incluído no total)</span>} />
        <Kpi rotulo="Repasse à Regional" valor={mil(F.totalRepasse)} detalhe={<span>{pct(pctRepasse, 1)} do faturamento</span>} />
        <Kpi rotulo="Despesas da Regional" valor={mil(F.totalDespesas)} detalhe={<span>contabilidade, eventos e missões</span>} />
        <Kpi destaque rotulo="Saldo da Regional" valor={mil(saldo)} detalhe={<span>repasse menos despesas</span>} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 8, marginTop: 10, background: "#F7F8FB", border: "1px solid #EEF1F5", borderRadius: 12, padding: "10px 12px" }}>
        {[
          ["Faturamento", "Tudo o que a Regional Sul faturou no ano: associações + serviços (missões, patrocínios e serviços em geral)."],
          ["Repasse à Regional", "A parte do faturamento que fica com a Regional Sul."],
          ["Despesas da Regional", "Custos pagos pela Regional: contabilidade, eventos e missões."],
          ["Saldo da Regional", "Repasse à Regional menos as despesas da Regional."],
        ].map(([t, d]) => (
          <div key={t} style={{ textAlign: "justify", hyphens: "auto", fontSize: 11.5, color: CINZA, lineHeight: 1.4 }}>
            <b style={{ color: NAVY, fontSize: 12 }}>{t}</b><br />{d}
          </div>
        ))}
      </div>
      {metaRealista && (
        <div style={{ marginTop: 10, fontSize: 12.5, color: CINZA }}>
          Meta de faturamento (cenário realista): {mil(metaRealista)}. Realizado: <b style={{ color: TINTA }}>{pct(F.total / metaRealista)}</b> da meta.
        </div>
      )}

      {/* Destaques */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 165px), 1fr))", gap: 10, marginTop: 16 }}>
        {destaques.map((d) => {
          const Icone = d.icone;
          return (
            <div key={d.titulo} style={{ borderRadius: 12, padding: "12px 14px", background: "#FFFFFF", border: "1px solid #E9ECF2", borderLeft: `4px solid ${d.cor}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 600, fontSize: 13.5, color: NAVY }}><Icone size={15} color={d.cor} /> {d.titulo}</div>
              <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 12.5, color: TINTA, lineHeight: 1.45, marginTop: 4 }}>{d.texto}</div>
            </div>
          );
        })}
      </div>

      {/* Mês a mês */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: 12, marginTop: 16 }}>
        <Bloco icone={Receipt} titulo="Faturamento mês a mês" subtitulo={`Em média, ${pct(pctRepasse, 1)} do faturamento ficou com a Regional como repasse. Destaque para ${maiorMes.mes === "Nov" ? "novembro" : maiorMes.mes}, o maior mês.`} style={{ gridColumn: "1 / -1" }}>
          <GraficoMensal />
        </Bloco>
        <Bloco icone={TrendingUp} titulo="Faturamento 2025 x 2026" subtitulo="Associações caíram, serviços quase triplicaram.">
          <Comparativo escala={c25.total} linhas={[
            { rotulo: "Associações", a: c25.associacoes, b: c26.associacoes },
            { rotulo: "Serviços", a: c25.servicos, b: c26.servicos },
            { rotulo: "Total", a: c25.total, b: c26.total },
          ]} />
        </Bloco>
        <Bloco icone={MapPin} titulo="Faturamento por estado" subtitulo="RS cresceu. PR segue como a maior praça.">
          <Comparativo escala={Math.max(...F.estados.map((e) => Math.max(e.v2025, e.v2026)))} linhas={F.estados.map((e) => ({ rotulo: `${e.nome} (${e.uf})`, a: e.v2025, b: e.v2026 }))} />
        </Bloco>
        <Bloco icone={Repeat} titulo="Faturamento recorrente x não recorrente" subtitulo="Mais da metade do faturamento veio de fontes pontuais.">
          <Recorrencia />
        </Bloco>
        <Bloco icone={Sparkles} titulo="Composição do faturamento 2026">
          <Composicao />
        </Bloco>
      </div>

      {/* Impacto nas associações */}
      <div style={{ marginTop: 12 }}>
        <Bloco icone={TrendingDown} titulo="O que mais impactou o faturamento" subtitulo="Associações que deixaram de faturar e as novas entradas em negociação que podem compensar.">
          <ImpactoAssociacoes />
        </Bloco>
      </div>

      {/* Saldo e despesas */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 330px), 1fr))", gap: 12, marginTop: 12 }}>
        <Bloco icone={Wallet} titulo="Saldo da Regional" subtitulo="Repasse à Regional menos despesas da Regional.">
          <Resultado saldo={saldo} />
        </Bloco>
        <Bloco icone={Receipt} titulo="Despesas da Regional 2026" subtitulo="Da maior para a menor.">
          <Despesas />
        </Bloco>
      </div>
    </Cartao>
  );
}
