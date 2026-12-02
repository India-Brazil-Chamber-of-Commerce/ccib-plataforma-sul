import React from "react";
import { CheckCircle2, AlertTriangle, CircleDashed, CalendarDays, Plane, Mic2, Target, Wallet, Building2 } from "lucide-react";
import {
  AVALIACAO_2026, RECEITAS_2026, CENARIOS_2027, POSSIVEIS_ASSOCIADOS, EVENTOS_ORGANIZADOS_2026,
  EVENTOS_PARTICIPACAO_2026, MISSOES_2026, PROJETOS_2027_2028,
} from "../data/planejamento2027";
import { NEGOCIOS_HUBSPOT } from "../data/seeds";
import { EXCLUIDAS_DO_INDICADOR, HISTORICO_REUNIOES_2026, PADRAO_REUNIAO_INTERNA } from "../data/historicoReunioes2026";
import { RESPONSAVEIS } from "../constants";

const NAVY = "#0B2545";
const LARANJA = "#B8752E";
const VERDE = "#0E7C3A";
const mono = "'IBM Plex Mono', monospace";
const serif = "'Fraunces', serif";

const normalizar = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Secao({ icone: Icone, titulo, subtitulo, children }) {
  return (
    <section style={{ background: "#FFFFFF", border: "1px solid #E3E6EC", borderRadius: 12, padding: "18px 20px", marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: subtitulo ? 4 : 14 }}>
        {Icone && <Icone size={18} color={NAVY} />}
        <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 18, color: NAVY, margin: 0 }}>{titulo}</h3>
      </div>
      {subtitulo && <p style={{ fontSize: 12.5, color: "#566175", margin: "0 0 14px" }}>{subtitulo}</p>}
      {children}
    </section>
  );
}

function ADefinir({ texto = "a definir" }) {
  return (
    <span style={{ fontFamily: mono, fontSize: 11, color: "#8992A6", background: "#F1F3F7", border: "1px dashed #D6DAE2", borderRadius: 6, padding: "2px 8px" }}>
      {texto}
    </span>
  );
}

function Lista({ itens, render }) {
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
      {itens.map((item, i) => (
        <li key={i} style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 13.5, color: "#1B2438", padding: "6px 0", borderBottom: "1px solid #F1F3F7" }}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: LARANJA, flexShrink: 0, transform: "translateY(-2px)" }} />
          {render(item)}
        </li>
      ))}
    </ul>
  );
}

const AVAL = {
  bom: { label: "Bom", cor: VERDE, fundo: "#EAF5EE", icone: CheckCircle2 },
  atencao: { label: "Ponto de atenção", cor: "#C1502E", fundo: "#FDF2F0", icone: AlertTriangle },
  "": { label: "A avaliar", cor: "#8992A6", fundo: "#F1F3F7", icone: CircleDashed },
};

export default function Planejamento2027Tab() {
  const reunioes2026 = HISTORICO_REUNIOES_2026.filter((h) => {
    const n = normalizar(h.nome);
    return h.tipo === "reuniao" && !PADRAO_REUNIAO_INTERNA.test(n) && !EXCLUIDAS_DO_INDICADOR.map(normalizar).includes(n);
  }).length;

  const kpis = [
    { valor: EVENTOS_ORGANIZADOS_2026.length, label: "eventos organizados", cor: NAVY },
    { valor: EVENTOS_PARTICIPACAO_2026.length, label: "eventos com participação ativa", cor: LARANJA },
    { valor: MISSOES_2026.length, label: "missões organizadas", cor: VERDE },
    { valor: reunioes2026, label: "reuniões comerciais (agenda, até 02/12)", cor: "#566175" },
  ];

  const negocio = (empresa) => NEGOCIOS_HUBSPOT.find((n) => normalizar(n.empresa) === normalizar(empresa));
  const resp = (id) => RESPONSAVEIS.find((r) => r.id === id);

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: LARANJA }}>Regional Sul</div>
        <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: 28, color: NAVY, margin: "4px 0 6px" }}>Planejamento 2027</h2>
        <p style={{ fontSize: 13.5, color: "#566175", margin: 0, maxWidth: 680 }}>
          Balanço de 2026 e projetos para 2027 e 2028 da Câmara de Comércio Índia Brasil (CCIB) na Regional Sul.
          Esboço em construção: os valores financeiros ainda serão incluídos.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10, marginBottom: 22 }}>
        {kpis.map((k) => (
          <div key={k.label} style={{ background: "#FFFFFF", border: "1px solid #E3E6EC", borderTop: `3px solid ${k.cor}`, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 28, color: "#1B2438", lineHeight: 1.1 }}>{k.valor}</div>
            <div style={{ fontSize: 12, color: "#566175", marginTop: 4 }}>{k.label}</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 21, color: NAVY, margin: "8px 0 14px", paddingBottom: 8, borderBottom: `2px solid ${NAVY}` }}>
        O que fizemos em 2026
      </h3>

      <Secao icone={Target} titulo="Avaliação por área">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
          {AVALIACAO_2026.map((a) => {
            const st = AVAL[a.avaliacao] || AVAL[""];
            const Icone = st.icone;
            return (
              <div key={a.area} style={{ display: "flex", gap: 10, alignItems: "center", background: st.fundo, borderRadius: 8, padding: "10px 12px" }}>
                <Icone size={18} color={st.cor} style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#1B2438" }}>{a.area}</div>
                  <div style={{ fontFamily: mono, fontSize: 11, color: st.cor }}>{st.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Secao>

      <Secao icone={Wallet} titulo="Financeiro 2026" subtitulo="Fontes de receita do ano. Valores serão incluídos quando disponíveis.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {RECEITAS_2026.map((g) => (
            <div key={g.grupo}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 14, color: NAVY }}>{g.grupo}</span>
                <ADefinir texto="total a definir" />
              </div>
              <Lista itens={g.itens} render={(it) => (<><span style={{ flex: 1 }}>{it}</span><ADefinir texto="R$ a definir" /></>)} />
            </div>
          ))}
        </div>
      </Secao>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        <Secao icone={CalendarDays} titulo="Eventos organizados">
          <Lista itens={EVENTOS_ORGANIZADOS_2026} render={(e) => (
            <span style={{ flex: 1 }}>{e.nome}{e.detalhe && <span style={{ color: "#566175" }}> ({e.detalhe})</span>}</span>
          )} />
        </Secao>
        <Secao icone={Mic2} titulo="Eventos com participação ativa">
          <Lista itens={EVENTOS_PARTICIPACAO_2026} render={(e) => (
            <>
              <span style={{ flex: 1 }}>{e.nome}</span>
              {e.data && <span style={{ fontFamily: mono, fontSize: 11, color: "#566175", whiteSpace: "nowrap" }}>{e.data}</span>}
            </>
          )} />
        </Secao>
      </div>

      <Secao icone={Plane} titulo="Missões organizadas">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
          {MISSOES_2026.map((m) => (
            <div key={m.nome} style={{ border: "1px solid #EEF1F5", borderLeft: `4px solid ${VERDE}`, borderRadius: 8, padding: "10px 12px" }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#1B2438" }}>{m.nome}</div>
              {m.detalhe && <div style={{ fontSize: 12, color: "#566175", marginTop: 3 }}>{m.detalhe}</div>}
            </div>
          ))}
        </div>
      </Secao>

      <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 21, color: NAVY, margin: "28px 0 14px", paddingBottom: 8, borderBottom: `2px solid ${NAVY}` }}>
        2027 e 2028
      </h3>

      <Secao icone={Target} titulo="Projetos 2027 e 2028">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
            <thead>
              <tr style={{ textAlign: "left", fontFamily: mono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.06em", color: "#8992A6" }}>
                <th style={{ padding: "6px 8px", borderBottom: "1px solid #E3E6EC" }}>Projeto</th>
                <th style={{ padding: "6px 8px", borderBottom: "1px solid #E3E6EC" }}>Tipo</th>
                <th style={{ padding: "6px 8px", borderBottom: "1px solid #E3E6EC" }}>Quando</th>
                <th style={{ padding: "6px 8px", borderBottom: "1px solid #E3E6EC" }}>Liderança</th>
                <th style={{ padding: "6px 8px", borderBottom: "1px solid #E3E6EC" }}>Receita prevista</th>
              </tr>
            </thead>
            <tbody>
              {PROJETOS_2027_2028.map((p) => {
                const r = resp(p.responsavel);
                return (
                  <tr key={p.nome}>
                    <td style={{ padding: "9px 8px", borderBottom: "1px solid #F1F3F7", fontWeight: 600, color: "#1B2438" }}>{p.nome}</td>
                    <td style={{ padding: "9px 8px", borderBottom: "1px solid #F1F3F7", color: "#566175" }}>{p.tipo}</td>
                    <td style={{ padding: "9px 8px", borderBottom: "1px solid #F1F3F7", fontFamily: mono, fontSize: 12, color: "#566175" }}>{p.periodo || <ADefinir />}</td>
                    <td style={{ padding: "9px 8px", borderBottom: "1px solid #F1F3F7" }}>{r ? <span style={{ color: r.accent, fontWeight: 600, fontSize: 12.5 }}>{r.label}</span> : <ADefinir />}</td>
                    <td style={{ padding: "9px 8px", borderBottom: "1px solid #F1F3F7" }}><ADefinir /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Secao>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        <Secao icone={Building2} titulo="Possíveis associados" subtitulo="Negociações em andamento no HubSpot.">
          <Lista itens={POSSIVEIS_ASSOCIADOS} render={(a) => {
            const n = negocio(a.empresaPlataforma);
            return (
              <>
                <span style={{ flex: 1, fontWeight: 600 }}>{a.nome}</span>
                {n ? (
                  <span style={{ fontFamily: mono, fontSize: 11, color: "#566175", textAlign: "right" }}>
                    {n.valor || "sem valor"}{n.data ? ` · previsão ${n.data.split("-").reverse().join("/")}` : ""}
                  </span>
                ) : <ADefinir texto="sem negócio no HubSpot" />}
              </>
            );
          }} />
        </Secao>

        <Secao icone={Wallet} titulo="Cenários financeiros 2027" subtitulo="Receita prevista por cenário. Valores serão incluídos quando disponíveis.">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {CENARIOS_2027.map((c, i) => (
              <div key={c.id} style={{ border: "1px solid #EEF1F5", borderTop: `3px solid ${[ "#566175", NAVY, VERDE ][i]}`, borderRadius: 8, padding: "10px", textAlign: "center" }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#1B2438", marginBottom: 8 }}>{c.nome}</div>
                <ADefinir />
              </div>
            ))}
          </div>
        </Secao>
      </div>
    </div>
  );
}
