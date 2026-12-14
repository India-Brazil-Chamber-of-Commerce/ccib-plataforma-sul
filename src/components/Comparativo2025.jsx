import React from "react";
import { History, TrendingUp, TrendingDown, ArrowRight, CalendarDays, Target, Receipt, UserMinus, Briefcase, Lightbulb } from "lucide-react";
import { RESULTADOS_2025 as R, FINANCEIRO_2026 as F, EVENTOS_ORGANIZADOS_2026, EVENTOS_PARTICIPACAO_2026 } from "../data/planejamento2027";

// "2026 em perspectiva": compara 2026 com os resultados de 2025, só nos indicadores com equivalente nos dois anos.
const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const CLARO = "#8992A6";
const POSITIVO = "#0E7C3A";
const NEGATIVO = "#C1502E";
const NEUTRO = "#2F6FB0";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

const mil = (v) => `R$ ${(v / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mil`;
const pct = (v, casas = 1) => `${(v * 100).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;
const normalizar = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

function Chip({ texto, tom }) {
  const cor = tom === "bom" ? POSITIVO : tom === "ruim" ? NEGATIVO : NEUTRO;
  const fundo = tom === "bom" ? "#EAF5EE" : tom === "ruim" ? "#FDF2F0" : "#EBF2FA";
  const Icone = tom === "bom" ? TrendingUp : tom === "ruim" ? TrendingDown : ArrowRight;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: cor, background: fundo, borderRadius: 20, padding: "2px 9px", fontSize: 11.5, fontWeight: 600, whiteSpace: "nowrap" }}>
      <Icone size={12} /> {texto}
    </span>
  );
}

function Par({ icone: Icone, titulo, v2025, n2025, v2026, n2026, chip, span }) {
  return (
    <div style={{ gridColumn: `span ${span}`, border: "1px solid #E9ECF2", borderRadius: 14, padding: "14px 16px", background: "#FFFFFF", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontWeight: 600, fontSize: 13.5, color: NAVY }}><Icone size={15} color={CINZA} /> {titulo}</span>
        {chip}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 8 }}>
        <div style={{ background: "#F5F7FA", borderRadius: 10, padding: "8px 10px", minWidth: 0, containerType: "inline-size" }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: CLARO }}>2025</div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(13px, 15cqi, 19px)", color: CINZA, whiteSpace: "nowrap" }}>{v2025}</div>
          {n2025 && <div style={{ fontSize: 11, color: CLARO, lineHeight: 1.35 }}>{n2025}</div>}
        </div>
        <ArrowRight size={16} color="#A3ABBB" />
        <div style={{ background: "#EEF3FA", border: "1px solid #D5E0EE", borderRadius: 10, padding: "8px 10px", minWidth: 0, containerType: "inline-size" }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: NEUTRO, fontWeight: 600 }}>2026</div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(13px, 15cqi, 19px)", color: NAVY, whiteSpace: "nowrap" }}>{v2026}</div>
          {n2026 && <div style={{ fontSize: 11, color: CINZA, lineHeight: 1.35 }}>{n2026}</div>}
        </div>
      </div>
    </div>
  );
}

export default function Comparativo2025({ Cartao, saidas2026 = [] }) {
  const metaRealista = 437473;
  const pctMeta = F.total / metaRealista;
  const varFat = (F.total - R.faturamento) / R.faturamento;
  const s25 = F.comparativo[2025].servicos;
  const s26 = F.comparativo[2026].servicos;
  const eventos26 = EVENTOS_ORGANIZADOS_2026.length + EVENTOS_PARTICIPACAO_2026.length;
  const novas25 = new Set(R.novasAssociacoes.map(normalizar));
  const saidasQueEntraramEm2025 = saidas2026.filter((n) => novas25.has(normalizar(n)));

  const a25 = F.comparativo[2025].associacoes;
  const a26 = F.comparativo[2026].associacoes;
  const perdaAssoc = a25 - a26;
  const ganhoServ = s26 - s25;
  const missoes = F.missoes.reduce((t, m) => t + m.valor, 0);
  const estado = (uf) => F.estados.find((e) => e.uf === uf);
  const dif = (uf) => estado(uf).v2026 - estado(uf).v2025;
  const totalNR = F.recorrentes + F.naoRecorrentes;
  const VERM = { cor: NEGATIVO, fundo: "#FDF6F3", borda: "#F1DDD6" };
  const VERDE_ = { cor: POSITIVO, fundo: "#F3FAF6", borda: "#D6EBDD" };
  const AZUL_ = { cor: NEUTRO, fundo: "#F3F7FC", borda: "#DCE7F4" };
  const leituras = [
    { ...VERM, titulo: `Associações: ${pct((a26 - a25) / a25)} (${mil(perdaAssoc)} a menos)`,
      texto: `A queda do faturamento veio das associações, que passaram de ${mil(a25)} para ${mil(a26)}. O ano teve ${saidas2026.length} saídas de associados${saidasQueEntraramEm2025.length ? `, e ${saidasQueEntraramEm2025.length} delas (${saidasQueEntraramEm2025.join(", ")}) eram associações conquistadas em 2025` : ""}. Ou seja, a maior parte das saídas foi de associados que não renovaram após o primeiro ano.` },
    { ...VERDE_, titulo: `Serviços: +${pct(ganhoServ / s25)} (${mil(ganhoServ)} a mais)`,
      texto: `Os serviços passaram de ${mil(s25)} para ${mil(s26)} e cobriram ${pct(ganhoServ / perdaAssoc, 0)} da perda nas associações. As missões empresariais responderam por ${pct(missoes / s26, 0)} desse faturamento (${mil(missoes)}), seguidas pelo patrocínio do FNI SC e pelos serviços em geral.` },
    { ...AZUL_, titulo: "Serviços pesam mais no repasse à Regional",
      texto: `Os serviços foram ${pct(s26 / F.total, 0)} do faturamento, mas ${pct(F.repasseServicos / F.totalRepasse, 0)} do repasse à Regional: em média, ${pct(F.repasseServicos / 89479.98, 0)} do faturamento de serviços ficou com a Regional, contra ${pct(F.repasseAssociacoes / 285640.43, 0)} nas associações.` },
    { ...VERM, titulo: "Queda concentrada em SC e PR",
      texto: `Santa Catarina teve ${mil(Math.abs(dif("SC")))} a menos (${pct(dif("SC") / estado("SC").v2025)}) e o Paraná ${mil(Math.abs(dif("PR")))} a menos (${pct(dif("PR") / estado("PR").v2025)}). O Rio Grande do Sul foi na direção contrária, com ${mil(dif("RS"))} a mais (+${pct(dif("RS") / estado("RS").v2025)}).` },
    { ...AZUL_, titulo: "Faturamento mais dependente de fontes pontuais",
      texto: `${pct(F.naoRecorrentes / totalNR, 0)} do faturamento de 2026 veio de fontes não recorrentes e ${pct(F.recorrentes / totalNR, 0)} de fontes recorrentes. A mudança no perfil acompanha a queda das associações e o crescimento dos serviços.` },
    { ...VERDE_, titulo: "Mesmo volume de eventos, com saldo positivo",
      texto: `A Regional manteve ${eventos26} eventos, como em 2025, superou a meta de missões (4 de 3) e fechou o ano com ${mil(F.totalRepasse - F.totalDespesas)} de saldo (repasse à Regional menos despesas da Regional).` },
  ];

  return (
    <Cartao icone={History} titulo="2026 em perspectiva" subtitulo="Comparação com 2025, nos indicadores que existem nos dois anos, e os principais aprendizados do ano." cor={NAVY} style={{ marginBottom: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 10 }}>
        <Par icone={Receipt} span={2} titulo="Faturamento total" v2025={mil(R.faturamento)} v2026={mil(F.total)}
          chip={<Chip tom="ruim" texto={pct(varFat)} />} />
        <Par icone={Target} span={2} titulo="Faturamento x meta" v2025={`+${pct(R.acimaDoPlanejado, 2)}`} n2025="acima do planejado" v2026={`${Math.round(pctMeta * 100)}%`} n2026="da meta realista"
          chip={<Chip tom="ruim" texto="abaixo da meta" />} />
        <Par icone={Briefcase} span={2} titulo="Faturamento de serviços" v2025={mil(s25)} n2025={`${pct(R.servicosAbaixoDoPlanejado)} vs. planejado`} v2026={mil(s26)} n2026="missões, patrocínio e serviços"
          chip={<Chip tom="bom" texto={`+${pct((s26 - s25) / s25)}`} />} />
        <Par icone={CalendarDays} span={3} titulo="Eventos" v2025={R.eventos} n2025={R.eventosDetalhe} v2026={eventos26} n2026={`${EVENTOS_ORGANIZADOS_2026.length} organizados + ${EVENTOS_PARTICIPACAO_2026.length} com participação ativa`}
          chip={<Chip tom="neutro" texto="mesmo volume" />} />
        <Par icone={UserMinus} span={3} titulo="Saídas de associados" v2025={R.saidas.length} n2025={R.saidas.join(", ")} v2026={saidas2026.length} n2026={saidas2026.join(", ")}
          chip={<Chip tom={saidas2026.length > R.saidas.length ? "ruim" : "bom"} texto={`${saidas2026.length - R.saidas.length >= 0 ? "+" : ""}${saidas2026.length - R.saidas.length}`} />} />
      </div>

      {/* Leitura dos resultados: interpretação do que aconteceu, sem propostas */}
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 8 }}>
        <Lightbulb size={16} color={NAVY} />
        <h5 style={{ fontFamily: serif, fontWeight: 600, fontSize: 16, color: NAVY, margin: 0 }}>O que os números mostram</h5>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 10, marginTop: 10 }}>
        {leituras.map((l, i) => (
          <div key={l.titulo} style={{ borderRadius: 12, padding: "12px 14px", background: l.fundo, border: `1px solid ${l.borda}`, borderLeft: `4px solid ${l.cor}`, gridColumn: l.largo ? "1 / -1" : undefined }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: mono, fontSize: 11, color: l.cor, fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</span>
              <span style={{ fontWeight: 600, fontSize: 13.5, color: NAVY }}>{l.titulo}</span>
            </div>
            <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 12.5, color: TINTA, lineHeight: 1.55, marginTop: 4 }}>{l.texto}</div>
          </div>
        ))}
      </div>
    </Cartao>
  );
}
