import React from "react";
import { Plane, Sparkles, Video, Mic2, Plus, CalendarDays, MapPin, Flag } from "lucide-react";
import { CALENDARIO_2027 } from "../data/planejamento2027";

// Calendário 2027 da Regional Sul, mês a mês (usado no Planejamento 2027 e na Visão Geral).

const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

const MESES_2027 = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
export const TIPO_CAL = {
  missao: { label: "Missão", plural: "missões", cor: "#0E7C3A", icone: Plane },
  evento: { label: "Evento da Câmara", plural: "eventos da Câmara", cor: "#B8752E", icone: Sparkles },
  webinar: { label: "Webinar", plural: "webinars", cor: "#13315C", icone: Video },
  participacao: { label: "Evento externo", plural: "eventos externos", cor: "#7A5AA6", icone: Mic2 },
  agenda: { label: "Agenda da Regional", plural: "agendas da Regional", cor: "#2F6FB0", icone: MapPin },
  data: { label: "Data comemorativa", plural: "datas comemorativas", cor: "#D9731A", icone: Flag },
};

// Ordena os itens do mês pelo primeiro dia informado (sem dia vão para o fim)
const primeiroDia = (c) => { const m = /\d+/.exec(c.dias || ""); return m ? Number(m[0]) : 99; };
const doMes = (m) => CALENDARIO_2027.filter((c) => c.mes === m).sort((a, b) => primeiroDia(a) - primeiroDia(b));

const TRIMESTRES = ["1º trimestre", "2º trimestre", "3º trimestre", "4º trimestre"];

// Mês em destaque: o mês atual, se já for 2027; antes disso, janeiro
function mesEmDestaque() {
  const hoje = new Date();
  if (hoje.getFullYear() < 2027) return 1;
  if (hoje.getFullYear() > 2027) return null;
  return hoje.getMonth() + 1;
}

// Versão em destaque para a Visão Geral: trimestres em colunas, meses empilhados, resumo por tipo
export function Calendario2027Destaque() {
  const destaque = mesEmDestaque();
  const livres = MESES_2027.filter((_, i) => !CALENDARIO_2027.some((c) => c.mes === i + 1)).length;
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
        <span style={{ display: "inline-flex", alignItems: "baseline", gap: 6, background: NAVY, color: "#FFFFFF", borderRadius: 999, padding: "6px 14px" }}>
          <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 17 }}>{CALENDARIO_2027.length}</span>
          <span style={{ fontSize: 12, opacity: 0.85 }}>compromissos previstos</span>
        </span>
        {Object.entries(TIPO_CAL).map(([id, t]) => {
          const n = CALENDARIO_2027.filter((c) => c.tipo === id).length;
          const Icone = t.icone;
          return (
            <span key={id} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: `${t.cor}12`, color: t.cor, border: `1px solid ${t.cor}33`, borderRadius: 999, padding: "6px 12px", fontSize: 12, fontWeight: 600 }}>
              <Icone size={13} /> {n} {n === 1 ? t.label.toLowerCase() : t.plural}
            </span>
          );
        })}
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#8992A6", border: "1px dashed #C9CFDA", borderRadius: 999, padding: "6px 12px", fontSize: 12 }}>
          <Plus size={13} /> {livres} {livres === 1 ? "mês livre" : "meses livres"}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 195px), 1fr))", gap: 14 }}>
        {TRIMESTRES.map((tri, t) => (
          <div key={tri}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "#B8752E" }}>{tri}</span>
              <span style={{ flex: 1, height: 1, background: "linear-gradient(to right, #FF993366, #0E7C3A22)" }} />
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {[0, 1, 2].map((k) => {
                const m = t * 3 + k + 1;
                const itens = doMes(m);
                const emDestaque = m === destaque;
                return (
                  <div key={m} style={{
                    position: "relative", borderRadius: 14, padding: "12px 14px 14px", minHeight: 84,
                    background: itens.length ? "#FFFFFF" : "#FAFBFC",
                    border: emDestaque ? "1.5px solid #FF9933" : itens.length ? "1px solid #E1E5EC" : "1px dashed #D6DAE2",
                    boxShadow: itens.length ? "0 1px 2px rgba(11,37,69,0.04), 0 6px 18px -10px rgba(11,37,69,0.18)" : "none",
                    overflow: "hidden",
                  }}>
                    {itens.length > 0 && <span style={{ position: "absolute", left: 0, top: 0, right: 0, height: 3, background: "linear-gradient(to right, #FF9933, #FFFFFF 50%, #0E7C3A)" }} />}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: itens.length ? 10 : 6 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                        <span style={{ fontFamily: mono, fontSize: 11, color: itens.length ? "#B8752E" : "#B8BFCC" }}>{String(m).padStart(2, "0")}</span>
                        <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 17, color: itens.length ? NAVY : "#A3ABBB" }}>{MESES_2027[m - 1]}</span>
                      </div>
                      {emDestaque ? (
                        <span style={{ fontSize: 10.5, fontWeight: 600, color: "#FFFFFF", background: "#FF9933", borderRadius: 999, padding: "2px 9px" }}>{new Date().getFullYear() < 2027 ? "Próximo" : "Agora"}</span>
                      ) : itens.length > 0 ? (
                        <span style={{ fontFamily: mono, fontSize: 10.5, color: CINZA, background: "#F1F3F7", borderRadius: 999, padding: "1px 8px" }}>{itens.length}</span>
                      ) : null}
                    </div>
                    {itens.length === 0 && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "#A3ABBB" }}><Plus size={12} /> Livre para novos projetos</span>
                    )}
                    <div style={{ display: "grid", gap: 7 }}>
                      {itens.map((c) => {
                        const tp = TIPO_CAL[c.tipo] || TIPO_CAL.evento;
                        const Icone = tp.icone;
                        return (
                          <div key={c.nome} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                            <span style={{ width: 26, height: 26, borderRadius: 8, background: `${tp.cor}14`, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              <Icone size={14} color={tp.cor} />
                            </span>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: 13, fontWeight: 600, color: TINTA, lineHeight: 1.3 }}>{c.nome}</div>
                              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 6px", marginTop: 2, fontSize: 11, color: tp.cor }}>
                                <span style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{tp.label}</span>
                                {c.dias && <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontFamily: mono, color: CINZA, whiteSpace: "nowrap" }}><CalendarDays size={10} /> {c.dias}</span>}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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
          const itens = doMes(i + 1);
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
