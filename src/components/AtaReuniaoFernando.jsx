import React from "react";
import { CheckSquare, Eye, Search, AlertCircle, Target } from "lucide-react";
import { ATA_REUNIAO_FERNANDO as A } from "../data/planejamento2027";

// Ata da reunião com o Fernando: pontos organizados por tema, cada um com o tipo (ação, acompanhar, avaliar).

const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const CLARO = "#8992A6";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

const TIPOS = {
  acao: { rotulo: "Ação", cor: "#0E7C3A", fundo: "#EAF5EE", icone: CheckSquare },
  acompanhar: { rotulo: "Acompanhar", cor: "#2F6FB0", fundo: "#EBF2FA", icone: Eye },
  avaliar: { rotulo: "Avaliar", cor: "#B8752E", fundo: "#FBF3EA", icone: Search },
};

function Etiqueta({ tipo }) {
  const t = TIPOS[tipo];
  const Icone = t.icone;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, color: t.cor, background: t.fundo, borderRadius: 20, padding: "2px 9px", whiteSpace: "nowrap" }}>
      <Icone size={11} /> {t.rotulo}
    </span>
  );
}

export default function AtaReuniaoFernando({ Cartao, icone }) {
  const todos = A.temas.flatMap((t) => t.itens);
  const conta = (tipo) => todos.filter((i) => i.tipo === tipo).length;
  return (
    <Cartao icone={icone} titulo={`Ata: ${A.titulo}`} subtitulo={`Registro de ${A.registro}. ${todos.length} pontos em ${A.temas.length} temas. Fonte: ${A.fonte}.`} cor={NAVY} style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
        {Object.entries(TIPOS).map(([id, t]) => (
          <div key={id} style={{ display: "flex", alignItems: "baseline", gap: 8, border: "1px solid #EEF1F5", borderTop: `3px solid ${t.cor}`, borderRadius: 10, padding: "8px 14px", minWidth: 120 }}>
            <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 24, color: TINTA }}>{conta(id)}</span>
            <span style={{ fontSize: 12, color: CINZA }}>{t.rotulo === "Ação" ? "ações" : t.rotulo === "Acompanhar" ? "para acompanhar" : "para avaliar"}</span>
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, border: "1px solid #EEF1F5", borderTop: "3px solid #FF9933", borderRadius: 10, padding: "8px 14px", minWidth: 120 }}>
          <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 24, color: TINTA }}>{todos.filter((i) => i.obj2027).length}</span>
          <span style={{ fontSize: 12, color: CINZA }}>já nos Objetivos 2027</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 14 }}>
        {A.temas.map((tema) => (
          <section key={tema.id} style={{ border: "1px solid #E9ECF2", borderRadius: 14, overflow: "hidden", background: "#FFFFFF" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "10px 16px", background: `${tema.cor}10`, borderBottom: `2px solid ${tema.cor}` }}>
              <h5 style={{ fontFamily: serif, fontWeight: 600, fontSize: 15.5, color: NAVY, margin: 0 }}>{tema.titulo}</h5>
              <span style={{ fontFamily: mono, fontSize: 11, color: CLARO }}>{tema.itens.length} {tema.itens.length === 1 ? "ponto" : "pontos"}</span>
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: "4px 16px 8px" }}>
              {tema.itens.map((i) => (
                <li key={i.titulo} style={{ padding: "10px 0", borderBottom: "1px solid #F1F3F7" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
                    <span style={{ fontWeight: 600, fontSize: 13.5, color: TINTA, lineHeight: 1.35 }}>{i.titulo}</span>
                    <Etiqueta tipo={i.tipo} />
                  </div>
                  {i.detalhe && <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 12.5, color: CINZA, lineHeight: 1.45, marginTop: 3 }}>{i.detalhe}</div>}
                  {(i.obj2027 || i.aConfirmar) && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                      {i.obj2027 && <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10.5, fontWeight: 600, color: "#B8752E", border: "1px solid #F1D6B8", borderRadius: 20, padding: "1px 8px" }}><Target size={10} /> Nos Objetivos 2027</span>}
                      {i.aConfirmar && <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10.5, color: "#C1502E", background: "#FDF2F0", borderRadius: 20, padding: "1px 8px" }}><AlertCircle size={10} /> A confirmar: {i.aConfirmar}</span>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Cartao>
  );
}
