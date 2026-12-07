import React from "react";
import { History, TrendingUp, TrendingDown, ArrowRight, CalendarDays, Target, Receipt, UserMinus, Briefcase, AlertTriangle } from "lucide-react";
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
        <div style={{ background: "#F5F7FA", borderRadius: 10, padding: "8px 10px", minWidth: 0 }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: CLARO }}>2025</div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 19, color: CINZA, whiteSpace: "nowrap" }}>{v2025}</div>
          {n2025 && <div style={{ fontSize: 11, color: CLARO, lineHeight: 1.35 }}>{n2025}</div>}
        </div>
        <ArrowRight size={16} color="#A3ABBB" />
        <div style={{ background: "#EEF3FA", border: "1px solid #D5E0EE", borderRadius: 10, padding: "8px 10px", minWidth: 0 }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: NEUTRO, fontWeight: 600 }}>2026</div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 19, color: NAVY, whiteSpace: "nowrap" }}>{v2026}</div>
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

  return (
    <Cartao icone={History} titulo="2026 em perspectiva" subtitulo="Comparação com os resultados de 2025, nos indicadores que existem nos dois anos." cor={NAVY} style={{ marginBottom: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 10 }}>
        <Par icone={Receipt} span={2} titulo="Faturamento total" v2025={mil(R.faturamento)} v2026={mil(F.total)}
          chip={<Chip tom="ruim" texto={pct(varFat)} />} />
        <Par icone={Target} span={2} titulo="Faturamento x meta" v2025={`+${pct(R.acimaDoPlanejado, 2)}`} n2025="acima do planejado" v2026={`${Math.round(pctMeta * 100)}%`} n2026="da meta realista"
          chip={<Chip tom="ruim" texto="abaixo da meta" />} />
        <Par icone={Briefcase} span={2} titulo="Receita de serviços" v2025={mil(s25)} n2025={`${pct(R.servicosAbaixoDoPlanejado)} vs. planejado`} v2026={mil(s26)} n2026="missões, patrocínio e serviços"
          chip={<Chip tom="bom" texto={`+${pct((s26 - s25) / s25)}`} />} />
        <Par icone={CalendarDays} span={3} titulo="Eventos" v2025={R.eventos} n2025={R.eventosDetalhe} v2026={eventos26} n2026={`${EVENTOS_ORGANIZADOS_2026.length} organizados + ${EVENTOS_PARTICIPACAO_2026.length} com participação ativa`}
          chip={<Chip tom="neutro" texto="mesmo volume" />} />
        <Par icone={UserMinus} span={3} titulo="Saídas de associados" v2025={R.saidas.length} n2025={R.saidas.join(", ")} v2026={saidas2026.length} n2026={saidas2026.join(", ")}
          chip={<Chip tom={saidas2026.length > R.saidas.length ? "ruim" : "bom"} texto={`${saidas2026.length - R.saidas.length >= 0 ? "+" : ""}${saidas2026.length - R.saidas.length}`} />} />
      </div>

      {/* Leituras estratégicas */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 10, marginTop: 14 }}>
        {saidasQueEntraramEm2025.length > 0 && (
          <div style={{ borderRadius: 12, padding: "12px 14px", background: "#FDF6F3", border: "1px solid #F1DDD6", borderLeft: `4px solid ${NEGATIVO}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 600, fontSize: 13.5, color: NAVY }}><AlertTriangle size={15} color={NEGATIVO} /> Retenção no primeiro ano</div>
            <div style={{ fontSize: 12.5, color: TINTA, lineHeight: 1.5, marginTop: 4 }}>
              {saidasQueEntraramEm2025.length} das {saidas2026.length} saídas de 2026 ({saidasQueEntraramEm2025.join(", ")}) foram associações conquistadas em 2025.
              Para 2027, vale um plano de acompanhamento dos novos associados desde o primeiro mês.
            </div>
          </div>
        )}
        <div style={{ borderRadius: 12, padding: "12px 14px", background: "#F3FAF6", border: "1px solid #D6EBDD", borderLeft: `4px solid ${POSITIVO}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 600, fontSize: 13.5, color: NAVY }}><TrendingUp size={15} color={POSITIVO} /> Serviços viraram o jogo</div>
          <div style={{ fontSize: 12.5, color: TINTA, lineHeight: 1.5, marginTop: 4 }}>
            Em 2025 os serviços ficaram {pct(Math.abs(R.servicosAbaixoDoPlanejado))} abaixo do planejado. Em 2026 a receita de serviços quase triplicou e ajudou a compensar a queda nas associações.
          </div>
        </div>
      </div>
    </Cartao>
  );
}
