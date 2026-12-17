import React from "react";
import { CALENDARIO_2027 } from "../data/planejamento2027";

// Calendário 2027 da Regional Sul, mês a mês (usado no Planejamento 2027 e na Visão Geral).

const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

const MESES_2027 = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
export const TIPO_CAL = {
  missao: { label: "Missão", cor: "#0E7C3A" },
  evento: { label: "Evento da Câmara", cor: "#B8752E" },
  webinar: { label: "Webinar", cor: "#13315C" },
  participacao: { label: "Evento externo", cor: "#7A5AA6" },
};

export default function Calendario2027() {
  return (
    <div>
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
    </div>
  );
}
