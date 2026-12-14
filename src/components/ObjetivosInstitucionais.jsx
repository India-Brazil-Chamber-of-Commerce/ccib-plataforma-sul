import React from "react";
import { Flag, Compass } from "lucide-react";
import { OBJETIVOS_INSTITUCIONAIS as D } from "../data/objetivosInstitucionais";
import { GEO_SUL } from "../data/geoSul";

// Objetivos institucionais (relacionamento, eventos, missões e presença regional), sem metas financeiras.
// Parte 1: balanço 2026 por status. Parte 2: objetivos 2027 por relação com 2026. Mapas de PR, SC e RS.

const NAVY = "#0B2545";
const TINTA = "#1B2438";
const CINZA = "#566175";
const CLARO = "#8992A6";
const serif = "'Fraunces', serif";
const mono = "'IBM Plex Mono', monospace";

const ST = {
  g: { cor: "#2E9E4F", rotulo: "Alcançado" },
  y: { cor: "#F0B400", rotulo: "Parcialmente alcançado", curto: "Parcial" },
  r: { cor: "#D9372B", rotulo: "Não alcançado" },
};
const REL = {
  cont: { cor: "#1F4E9C", rotulo: "Continuidade" },
  ret: { cor: "#7A3FB0", rotulo: "Retomada" },
  novo: { cor: "#8A8C88", rotulo: "Novo" },
};
const PILOTO = { cor: "#E0561B", fundo: "#FDEEE6", rotulo: "Projeto piloto" };
const TERRA = "#E6EAF0";

const contar = (lista, campo, valor) => lista.filter((o) => o[campo] === valor).length;
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

function Ladrilho({ cor, tracejado, titulo }) {
  return (
    <span title={titulo} style={{ width: 26, height: 26, borderRadius: 5, display: "inline-block", background: tracejado ? "transparent" : cor, border: tracejado ? `2px dashed ${cor}` : "none" }} />
  );
}

function Legenda({ itens }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", fontSize: 12, color: CINZA, marginTop: 10 }}>
      {itens.map(([cor, rotulo, forma]) => (
        <span key={rotulo} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{
            width: forma === "cap" ? 9 : 12, height: forma === "cap" ? 9 : 12,
            borderRadius: forma === "c" ? "50%" : forma === "cap" ? 1 : 3,
            background: forma === "novo" ? "transparent" : cor, border: forma === "novo" ? `2px dashed ${cor}` : "none",
          }} />
          {rotulo}
        </span>
      ))}
    </div>
  );
}

function Mapa({ uf, pontos, legenda, itensLegenda }) {
  const m = GEO_SUL.maps[uf];
  const P = 60;
  return (
    <figure style={{ margin: 0, background: "#F7F8FB", border: "1px solid #EEF1F5", borderRadius: 12, padding: "12px 12px 10px" }}>
      <svg viewBox={`${-P - 50} -34 ${m.w + 2 * P + 100} ${m.h + 72}`} role="img" aria-label={`Mapa: ${legenda}`} style={{ display: "block", width: "100%", height: "auto" }}>
        <path d={m.d} fill={TERRA} stroke="#A3ABBB" strokeWidth="1.2" strokeLinejoin="round" />
        {pontos.map(([cidade, tipo, lado]) => {
          const [x, y] = GEO_SUL.cities[cidade];
          const o = { r: [15, 7, "start"], l: [-15, 7, "end"], a: [0, -16, "middle"], b: [0, 30, "middle"] }[lado];
          const cor = tipo === "g" ? ST.g.cor : REL[tipo]?.cor;
          return (
            <g key={cidade}>
              {tipo === "cap" ? (
                <rect x={x - 6} y={y - 6} width="12" height="12" fill={NAVY} />
              ) : tipo === "novo" ? (
                <circle cx={x} cy={y} r="9.5" fill={TERRA} stroke={REL.novo.cor} strokeWidth="2.5" strokeDasharray="3 2.5" />
              ) : (
                <circle cx={x} cy={y} r="10" fill={cor} stroke={TERRA} strokeWidth="2.5" />
              )}
              <text x={x + o[0]} y={y + o[1]} textAnchor={o[2]} style={{ font: `${tipo === "cap" ? 500 : 600} 19px 'IBM Plex Sans', system-ui, sans-serif`, fill: tipo === "cap" ? CINZA : TINTA, paintOrder: "stroke", stroke: TERRA, strokeWidth: 5, strokeLinejoin: "round" }}>{cidade}</text>
            </g>
          );
        })}
      </svg>
      <Legenda itens={itensLegenda} />
      <p style={{ textAlign: "justify", hyphens: "auto", fontSize: 12, color: CINZA, margin: "6px 2px 0" }}>{legenda}</p>
    </figure>
  );
}

function Abertura({ titulo, numeros, linhas, legenda }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 18, alignItems: "start" }}>
      <div>
        <h4 style={{ fontFamily: serif, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: NAVY, margin: "0 0 14px" }}>{titulo}</h4>
        <div style={{ display: "grid", gap: 8 }}>
          {numeros.map(([n, rotulo, cor]) => (
            <div key={rotulo} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 38, lineHeight: 1, color: cor, minWidth: "1.3em" }}>{n}</span>
              <span style={{ fontSize: 14, color: CINZA }}>{rotulo}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#F7F8FB", border: "1px solid #EEF1F5", borderRadius: 12, padding: "12px 16px" }}>
        {linhas.map((l, i) => (
          <div key={l.nome} style={{ display: "grid", gridTemplateColumns: "minmax(90px, 140px) 1fr auto", alignItems: "center", gap: 10, padding: "8px 0", borderTop: i ? "1px solid #E9ECF2" : "none" }}>
            <span style={{ fontWeight: 600, fontSize: 13, color: TINTA }}>{l.nome}</span>
            <span style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>{l.ladrilhos}</span>
            <span style={{ fontFamily: mono, fontSize: 11.5, color: CLARO, whiteSpace: "nowrap" }}>{l.total}</span>
          </div>
        ))}
        <Legenda itens={legenda} />
      </div>
    </div>
  );
}

function Bloco({ d, lista, mapa }) {
  return (
    <div style={{ borderTop: "1px solid #E9ECF2", paddingTop: 16, marginTop: 18 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "4px 16px", marginBottom: 10 }}>
        <h5 style={{ fontFamily: serif, fontWeight: 600, fontSize: 19, color: NAVY, margin: 0 }}>{d.nome}</h5>
        <span style={{ fontSize: 12.5, color: CINZA }}>{lista.resumo}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: mapa ? "repeat(auto-fit, minmax(min(100%, 340px), 1fr))" : "1fr", gap: 18, alignItems: "start" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: `2px solid ${NAVY}`, display: mapa ? "block" : "grid", gridTemplateColumns: mapa ? undefined : "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", columnGap: 24 }}>
          {lista.itens}
        </ul>
        {mapa}
      </div>
    </div>
  );
}

const li = { display: "grid", gridTemplateColumns: "18px 1fr", gap: 10, padding: "10px 0", borderBottom: "1px solid #EEF1F5" };

export function Balanco2026({ Cartao }) {
  const todos = D.flatMap((d) => d.b2026);
  const g = contar(todos, "st", "g"), y = contar(todos, "st", "y"), r = contar(todos, "st", "r");
  return (
    <Cartao icone={Flag} titulo="Objetivos institucionais 2026" subtitulo="Relacionamento institucional, eventos, missões e presença regional. Não incluem metas financeiras." cor={NAVY} style={{ marginBottom: 18 }}>
      <Abertura
        titulo={`${g} de ${todos.length} objetivos institucionais alcançados em 2026`}
        numeros={[[g, "alcançados", ST.g.cor], [y, "parcialmente alcançados", ST.y.cor], [r, r === 1 ? "não alcançado" : "não alcançados", ST.r.cor]]}
        linhas={D.map((d) => ({
          nome: d.nome,
          ladrilhos: d.b2026.map((o) => <Ladrilho key={o.nome} cor={ST[o.st].cor} titulo={`${o.nome}: ${ST[o.st].rotulo}`} />),
          total: `${contar(d.b2026, "st", "g")} de ${d.b2026.length}`,
        }))}
        legenda={[[ST.g.cor, "Alcançado"], [ST.y.cor, "Parcialmente alcançado"], [ST.r.cor, "Não alcançado"]]}
      />
      {D.map((d) => {
        const partes = [];
        const a = contar(d.b2026, "st", "g"), p = contar(d.b2026, "st", "y"), n = contar(d.b2026, "st", "r");
        if (a) partes.push(plural(a, "alcançado", "alcançados"));
        if (p) partes.push(plural(p, "parcial", "parciais"));
        if (n) partes.push(plural(n, "não alcançado", "não alcançados"));
        return (
          <Bloco key={d.id} d={d}
            lista={{
              resumo: partes.join(", "),
              itens: d.b2026.map((o) => (
                <li key={o.nome} style={li}>
                  <span style={{ width: 13, height: 13, borderRadius: "50%", background: ST[o.st].cor, marginTop: 4 }} />
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 13.5, color: TINTA }}>{o.nome}</span>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: CLARO, marginLeft: 6, whiteSpace: "nowrap" }}>{ST[o.st].curto || ST[o.st].rotulo}</span>
                    {o.obs && <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 12.5, color: CINZA, marginTop: 2, lineHeight: 1.45 }}>{o.obs}</div>}
                  </div>
                </li>
              )),
            }}
            mapa={d.uf ? (
              <Mapa uf={d.uf} pontos={d.mapa2026} legenda={d.legenda2026}
                itensLegenda={[[ST.g.cor, "Presença em 2026", "c"], ...(d.mapa2026.some((p) => p[1] === "cap") ? [[NAVY, "Capital", "cap"]] : [])]} />
            ) : null}
          />
        );
      })}
    </Cartao>
  );
}

const etiqueta = { display: "inline-block", fontSize: 11, fontWeight: 600, borderRadius: 20, padding: "1px 9px" };

// Projeto piloto: ocupa a linha inteira, com borda, fundo e etiqueta próprios em laranja.
function ItemPiloto({ o }) {
  return (
    <li style={{ gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "18px 1fr", gap: 10, margin: "14px 0 4px", padding: "14px 16px", background: PILOTO.fundo, border: `1.5px solid ${PILOTO.cor}`, borderRadius: 10 }}>
      <span style={{ width: 13, height: 13, borderRadius: 3, marginTop: 4, background: PILOTO.cor }} />
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 5 }}>
          <span style={{ ...etiqueta, color: CINZA, border: `1.5px dashed ${REL.novo.cor}`, background: "#FFFFFF" }}>{REL.novo.rotulo}</span>
          <span style={{ ...etiqueta, color: "#FFFFFF", background: PILOTO.cor }}>{PILOTO.rotulo}</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.3, color: TINTA }}>{o.nome}</div>
        {o.obs && <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 13, color: TINTA, opacity: 0.85, marginTop: 4, lineHeight: 1.5 }}>{o.obs}</div>}
        {o.apoio && (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginTop: 9 }}>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: CINZA }}>Apoio necessário:</span>
            {o.apoio.map((a) => (
              <span key={a} style={{ fontSize: 11.5, fontWeight: 500, color: TINTA, background: "#FFFFFF", border: "1px solid #F1C7B1", borderRadius: 20, padding: "2px 10px" }}>{a}</span>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export function Objetivos2027({ Cartao }) {
  const todos = D.flatMap((d) => d.o2027);
  const c = contar(todos, "rel", "cont"), r = contar(todos, "rel", "ret"), n = contar(todos, "rel", "novo");
  return (
    <Cartao icone={Compass} titulo="Objetivos institucionais 2027" subtitulo="Cada objetivo indica sua relação com 2026: continuidade (avança sobre algo alcançado), retomada (nova chance a algo parcial, não alcançado ou já tentado) ou novo." cor="#7A3FB0" style={{ marginBottom: 18 }}>
      <Abertura
        titulo={`${todos.length} objetivos institucionais para 2027, ${c + r} deles construídos sobre 2026`}
        numeros={[[c, "continuidade", REL.cont.cor], [r, "retomada", REL.ret.cor], [n, "novos", REL.novo.cor]]}
        linhas={D.map((d) => ({
          nome: d.nome,
          ladrilhos: d.o2027.map((o) => o.piloto
            ? <Ladrilho key={o.nome} cor={PILOTO.cor} titulo={`${o.nome}: ${REL[o.rel].rotulo}, ${PILOTO.rotulo}`} />
            : <Ladrilho key={o.nome} cor={REL[o.rel].cor} tracejado={o.rel === "novo"} titulo={`${o.nome}: ${REL[o.rel].rotulo}`} />),
          total: d.o2027.length,
        }))}
        legenda={[[REL.cont.cor, "Continuidade"], [REL.ret.cor, "Retomada"], [REL.novo.cor, "Novo", "novo"], ...(todos.some((o) => o.piloto) ? [[PILOTO.cor, PILOTO.rotulo]] : [])]}
      />
      {D.map((d) => {
        const partes = [];
        const a = contar(d.o2027, "rel", "cont"), b = contar(d.o2027, "rel", "ret"), e = contar(d.o2027, "rel", "novo");
        if (a) partes.push(plural(a, "continuidade", "continuidades"));
        if (b) partes.push(plural(b, "retomada", "retomadas"));
        if (e) partes.push(plural(e, "novo", "novos"));
        const tipos = new Set(d.mapa2027 ? d.mapa2027.map((p) => p[1]) : []);
        return (
          <Bloco key={d.id} d={d}
            lista={{
              resumo: partes.join(", "),
              itens: d.o2027.map((o) => o.piloto ? <ItemPiloto key={o.nome} o={o} /> : (
                <li key={o.nome} style={li}>
                  <span style={{ width: 13, height: 13, borderRadius: 3, marginTop: 4, background: o.rel === "novo" ? "transparent" : REL[o.rel].cor, border: o.rel === "novo" ? `2px dashed ${REL.novo.cor}` : "none" }} />
                  <div>
                    <span style={{ display: "inline-block", fontSize: 11, fontWeight: 600, borderRadius: 20, padding: "1px 9px", marginBottom: 3, color: o.rel === "novo" ? CINZA : "#FFFFFF", background: o.rel === "novo" ? "transparent" : REL[o.rel].cor, border: o.rel === "novo" ? `1.5px dashed ${REL.novo.cor}` : "none" }}>{REL[o.rel].rotulo}</span>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: TINTA }}>{o.nome}</div>
                    {o.obs && <div style={{ textAlign: "justify", hyphens: "auto", fontSize: 12.5, color: CINZA, marginTop: 2, lineHeight: 1.45 }}>{o.obs}</div>}
                  </div>
                </li>
              )),
            }}
            mapa={d.uf ? (
              <Mapa uf={d.uf} pontos={d.mapa2027} legenda={d.legenda2027}
                itensLegenda={[
                  ...(tipos.has("cont") ? [[REL.cont.cor, "Continuidade", "c"]] : []),
                  ...(tipos.has("ret") ? [[REL.ret.cor, "Retomada", "c"]] : []),
                  ...(tipos.has("novo") ? [[REL.novo.cor, "Novo", "novo"]] : []),
                  ...(tipos.has("cap") ? [[NAVY, "Capital", "cap"]] : []),
                ]} />
            ) : null}
          />
        );
      })}
    </Cartao>
  );
}
