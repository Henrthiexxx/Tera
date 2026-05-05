// === DADOS DO SIMULADOR ===

const CHARACTERS = [
  {
    id: "livia",
    name: "Lívia Brandão",
    role: "Investigadora particular",
    traits: ["Intuitiva", "Persistente"],
    glyph: "L",
    hue: 12,
    archetype: "investigator",
    status: "online",
    intent: "Investigar",
    rationale: "Curiosidade + responsabilidade",
    suggestedAction: "Analisar símbolo e relacionar com textos antigos.",
  },
  {
    id: "caleb",
    name: "Caleb Torres",
    role: "Ex-militar / inventor",
    traits: ["Leal", "Reservado"],
    glyph: "C",
    hue: 200,
    archetype: "soldier",
    status: "online",
  },
  {
    id: "maya",
    name: "Maya Chen",
    role: "Engenheira de sistemas",
    traits: ["Analítica", "Curiosa"],
    glyph: "M",
    hue: 160,
    archetype: "engineer",
    status: "online",
  },
  {
    id: "augusto",
    name: "Dr. Augusto Vale",
    role: "Arqueólogo",
    traits: ["Erudito", "Cético"],
    glyph: "A",
    hue: 40,
    archetype: "scholar",
    status: "online",
  },
  {
    id: "helena",
    name: "Helena Duarte",
    role: "Diplomata",
    traits: ["Carismática", "Diplomática"],
    glyph: "H",
    hue: 320,
    archetype: "diplomat",
    status: "online",
  },
  {
    id: "rafael",
    name: "Rafael Mendez",
    role: "Jornalista",
    traits: ["Observador", "Irônico"],
    glyph: "R",
    hue: 270,
    archetype: "journalist",
    status: "idle",
  },
  {
    id: "sistema",
    name: "Voz do Sistema",
    role: "Narração / Ambiente",
    traits: ["Neutro"],
    glyph: "∿",
    hue: 280,
    archetype: "system",
    status: "online",
    isSystem: true,
  },
  {
    id: "isolda",
    name: "Isolda Ferraz",
    role: "Linguista",
    traits: ["Paciente", "Metódica"],
    glyph: "I",
    hue: 90,
    archetype: "scholar",
    status: "offline",
  },
  {
    id: "tobias",
    name: "Tobias Rey",
    role: "Guia local",
    traits: ["Pragmático", "Cauteloso"],
    glyph: "T",
    hue: 25,
    archetype: "guide",
    status: "offline",
  },
];

const WORLD_RULES = [
  { id: "r1", text: "A tecnologia avançada é rara e mal compreendida.", on: true },
  { id: "r2", text: "Conhecimento antigo é fragmentado e perigoso.", on: true },
  { id: "r3", text: "Espécies não-humanas são confidenciais.", on: true },
  { id: "r4", text: "Magia é tratada como ritual, não religião.", on: true },
  { id: "r5", text: "NPCs não têm conhecimento do futuro.", on: true },
  { id: "r6", text: "Mortes são permanentes nesta sessão.", on: false },
];

const SCENE = {
  title: "O Dossiê de Aethel",
  description:
    "O grupo explora ruínas subterrâneas em busca de um artefato capaz de decifrar símbolos ancestrais.",
  location: "Antiga biblioteca subterrânea",
  weather: "Seco / 18°C",
  time: "Noite • 23:47",
};

const INITIAL_LOG = [
  {
    t: "23:47:18",
    charId: "livia",
    tag: "fala",
    text: "Este símbolo… não aparece em nenhum registro conhecido. Caleb, o que acha da posição das marcas?",
  },
  {
    t: "23:47:23",
    charId: "caleb",
    tag: "reage",
    text: "A disposição sugere um mecanismo de travamento. Alguém aqui sabia o que estava fazendo.",
  },
  {
    t: "23:47:26",
    charId: "maya",
    tag: "observa",
    text: "As inscrições têm padrão fractal. Pode ser um algoritmo… ou uma chave.",
  },
  {
    t: "23:47:36",
    charId: "augusto",
    tag: "fala",
    text: "Lembro de textos antigos sobre os Guardiões de Aethel. Eles selavam conhecimentos para protegê-los de mãos indesejadas.",
  },
  {
    t: "23:47:41",
    charId: "sistema",
    tag: "ação",
    text: "Um leve tremor percorre o chão. Poeira cai do teto. A temperatura cai 1°C.",
    isSystem: true,
  },
  {
    t: "23:47:47",
    charId: "helena",
    tag: "age",
    text: "Helena ajusta a lanterna e ilumina um painel lateral com inscrições menores.",
  },
  {
    t: "23:47:52",
    charId: "sistema",
    tag: "narração",
    text: "O ar parece mais denso aqui. Sussurros antigos ecoam entre as colunas.",
    isSystem: true,
  },
];

// "Banco de respostas" simulando a IA local — reconhece personagem + cenário
const CHAR_RESPONSES = {
  livia: {
    fala: [
      "Tem algo errado nesse padrão. Não está ali por acaso — alguém quis que fosse encontrado.",
      "Esperem. Antes de tocar em qualquer coisa, deixem eu mapear isso.",
      "Augusto, esse símbolo bate com algo dos seus livros?",
    ],
    age: [
      "Lívia se aproxima do painel, retira o caderno e copia as marcas com cuidado.",
      "Lívia ilumina os cantos da sala procurando por rastros recentes.",
    ],
  },
  caleb: {
    fala: [
      "Posição defensiva. Se algo se mover, eu reajo primeiro — fiquem atrás de mim.",
      "Não gosto disso. Tem fio de tensão atrás daquele relevo.",
    ],
    age: [
      "Caleb cobre a entrada do corredor e checa o ângulo de visão.",
      "Caleb desliga a luz por um instante para escutar o ambiente.",
    ],
  },
  maya: {
    fala: [
      "Se a sequência for fractal mesmo, posso reconstruir os faltantes em alguns minutos.",
      "Estou capturando os padrões. Não toquem ainda — deixa eu rodar a simulação.",
    ],
    age: ["Maya monta um esquema rápido no tablet e cruza com o banco de dados local."],
  },
  augusto: {
    fala: [
      "Já vi essa marca em um fragmento da coleção Aethel. É um aviso, não um convite.",
      "Cuidado — quem selou isto não era amador. Há camadas de proteção.",
    ],
    age: ["Augusto retira luvas e examina a borda esculpida com a lupa."],
  },
  helena: {
    fala: [
      "Vamos com calma. Se há guardiões, eles podem estar nos observando.",
      "Se eu fosse quem selou isto, deixaria uma forma honrada de pedir passagem.",
    ],
    age: ["Helena recua um passo e abre os braços, gesto antigo de boa-fé."],
  },
  rafael: {
    fala: [
      "Anotando tudo. Isso aqui vai render uma matéria absurda — se sairmos vivos.",
      "Alguém viu o que eu vi naquele canto? Ou foi impressão minha?",
    ],
    age: ["Rafael fotografa o painel de três ângulos e marca a hora no gravador."],
  },
  sistema: {
    narração: [
      "Os tochas tremulam, e por um instante as inscrições parecem se reorganizar sozinhas.",
      "O silêncio se aprofunda. Um leve odor de incenso antigo se espalha pela sala.",
      "À distância, água pinga em ritmo regular — quase como contagem.",
    ],
    ação: [
      "Uma fissura fina se abre no centro do piso. Nenhuma poeira sobe.",
      "A lanterna de Maya pisca duas vezes e estabiliza.",
    ],
  },
};

const TAG_VARIANTS = {
  fala: { color: "var(--accent)", label: "fala" },
  reage: { color: "var(--blue)", label: "reage" },
  observa: { color: "var(--green)", label: "observa" },
  age: { color: "var(--violet)", label: "age" },
  ação: { color: "var(--amber)", label: "ação" },
  narração: { color: "var(--violet)", label: "narração" },
};

window.CHARACTERS = CHARACTERS;
window.WORLD_RULES = WORLD_RULES;
window.SCENE = SCENE;
window.INITIAL_LOG = INITIAL_LOG;
window.CHAR_RESPONSES = CHAR_RESPONSES;
window.TAG_VARIANTS = TAG_VARIANTS;
