// Objetivos institucionais da Regional Sul (relacionamento, eventos, missões e presença regional; sem metas financeiras).
// Conteúdo aprovado pelo Gustavo (referência visual "Objetivos Regional Sul 2026-2027"), incluído a pedido da Bianca em 07/12/2026.
// 2026: status "g" (alcançado), "y" (parcialmente alcançado), "r" (não alcançado).
// 2027: relação "cont" (continuidade), "ret" (retomada), "novo". piloto: true = projeto piloto (destaque em laranja).
// Mapa: [cidade, tipo, lado do rótulo (r, l, a = acima, b = abaixo)]; tipo "cap" = capital de referência.
export const OBJETIVOS_INSTITUCIONAIS = [
  {
    id: "gerais", nome: "Objetivos Gerais",
    b2026: [
      { nome: "India Soft", st: "g" },
      { nome: "IPHEX / India Health", st: "g" },
      { nome: "Missão AVA (Agroadvance)", st: "g" },
    ],
    o2027: [
      { nome: "India Soft com pelo menos 2 participantes do Sul", rel: "cont", obs: "A partir de: India Soft. Meta mais exigente para o Sul." },
      { nome: "IPHEX / India Health com foco no setor público", rel: "cont", obs: "A partir de: IPHEX / India Health. Mesmo evento, novo foco." },
      {
        nome: "Novo modelo de negócio baseado em performance: piloto com a Intelltech", rel: "novo", piloto: true,
        obs: "Primeira iniciativa de uma nova fase da Regional Sul, além do modelo tradicional de associação: remuneração por resultados sobre negócios gerados. Foco em mineração, setor em que a Câmara tem ótimo relacionamento com associados e onde há potencial de empresas indianas. Percentual e faturamento a definir.",
        apoio: ["Diretoria", "Inteligência de Mercado", "Projetos Estratégicos (Parcerias)"],
      },
    ],
  },
  {
    id: "pr", nome: "Paraná", uf: "PR",
    b2026: [
      { nome: "Mais presença no interior", st: "y", obs: "Conseguimos Maringá, Cianorte, Paranavaí, Lapa e Irati." },
      { nome: "Road Show FIEP", st: "g" },
      { nome: "Projeto Lei Rouanet", st: "g" },
      { nome: "Aproximar Wipro e Motherson", st: "y", obs: "Conseguimos aproximação com a Motherson, mas houve mudanças na diretoria." },
      { nome: "MoU Paraná4Business", st: "y", obs: "Falta assinatura." },
    ],
    mapa2026: [["Paranavaí", "g", "r"], ["Maringá", "g", "r"], ["Cianorte", "g", "b"], ["Irati", "g", "a"], ["Lapa", "g", "b"], ["Curitiba", "cap", "r"]],
    legenda2026: "5 cidades do interior em 2026, além da capital.",
    o2027: [
      { nome: "Explorar mais a Região Oeste (Cascavel, Foz do Iguaçu, Toledo, Pato Branco)", rel: "ret", obs: "A partir de: Mais presença no interior. Leva a interiorização a uma nova região." },
      { nome: "Maior integração ao Projeto Supercomputadores (Fundação Araucária + HI-Mix)", rel: "novo" },
      { nome: "IPA Day: encontro para associados", rel: "novo" },
      { nome: "Pocket FNI Paraná: evento de negócios de menor porte", rel: "novo", obs: "Versão compacta do FNI, que já foi realizado no Paraná em 2024." },
    ],
    mapa2027: [["Toledo", "ret", "r"], ["Cascavel", "ret", "r"], ["Foz do Iguaçu", "ret", "b"], ["Pato Branco", "ret", "r"], ["Curitiba", "cap", "r"]],
    legenda2027: "Região Oeste: 4 cidades-alvo em 2027.",
  },
  {
    id: "sc", nome: "Santa Catarina", uf: "SC",
    b2026: [
      { nome: "Aproximação com WEG, NIDEC e ZOHO", st: "g" },
      { nome: "FNI SC", st: "g" },
      { nome: "Evento em Chapecó com A. Ballão", st: "y", obs: "Planejado com A. Ballão para 2027." },
      { nome: "Consolidar relacionamento com o Governo de SC", st: "g" },
      { nome: "Aproximação com a InvestSC", st: "g" },
    ],
    mapa2026: [["Joinville", "g", "l"], ["Florianópolis", "g", "l"]],
    legenda2026: "Florianópolis (Governo de SC e InvestSC) e Joinville.",
    o2027: [
      { nome: "Sugerir webinar para a WEG", rel: "cont", obs: "A partir de: Aproximação com WEG, NIDEC e ZOHO." },
      { nome: "Missão do Governo de SC em abril/2027 (inauguração da NIDEC na Índia)", rel: "cont", obs: "A partir de: relacionamento com o Governo de SC e aproximação com a NIDEC." },
      { nome: "Evento com A. Ballão em Chapecó", rel: "ret", obs: "A partir de: Evento em Chapecó com A. Ballão, já planejado." },
      { nome: "Evento de negócios no Vale do Itajaí", rel: "novo", obs: "Joinville como referência." },
    ],
    mapa2027: [["Chapecó", "ret", "b"], ["Joinville", "novo", "l"], ["Florianópolis", "cap", "l"]],
    legenda2027: "Chapecó: evento com A. Ballão. Joinville: referência para o evento de negócios no Vale do Itajaí. A missão de abril acontece na Índia.",
  },
  {
    id: "rs", nome: "Rio Grande do Sul", uf: "RS",
    b2026: [
      { nome: "Aproximação com Taurus, Perto e Tramontina", st: "y", obs: "Taurus e Perto participaram do nosso evento. Não conseguimos a Tramontina." },
      { nome: "Consolidação InvestRS + FIERGS", st: "g" },
      { nome: "FNI Porto Alegre", st: "g" },
      { nome: "Apresentação no Instituto Caldeira", st: "r", obs: "Houve troca em alguns setores e a comunicação parou." },
      { nome: "Participar do South Summit", st: "y", obs: "Já tivemos reunião com a organização. O objetivo é sugerir um keynote ou palestrante." },
    ],
    mapa2026: [["Porto Alegre", "g", "r"]],
    legenda2026: "Porto Alegre: FNI, InvestRS e FIERGS.",
    o2027: [
      { nome: "Aproximação com o setor fumageiro", rel: "novo" },
      { nome: "Aproximação com o setor de maçãs", rel: "novo" },
      { nome: "Apresentação no Instituto Caldeira, usando os contatos do Governo e da InvestRS", rel: "ret", obs: "A partir de: Instituto Caldeira, apoiado na relação com InvestRS + FIERGS." },
      { nome: "Marcar presença no South Summit, visando stand em 2028", rel: "ret", obs: "A partir de: Participar do South Summit." },
      { nome: "Tentar novamente a Mahindra", rel: "ret" },
    ],
    mapa2027: [["Porto Alegre", "ret", "b"], ["Santa Cruz do Sul", "novo", "a"], ["Vacaria", "novo", "l"]],
    legenda2027: "Porto Alegre: Instituto Caldeira e South Summit. Santa Cruz do Sul (fumo) e Vacaria (maçã) são polos de referência dos novos setores.",
  },
];
