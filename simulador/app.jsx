const { useState: useS, useEffect: useE, useMemo: useM, useRef: useR } = React;

const TWEAK_DEFAULTS = {
  "accentHue": 70,
  "modelOnline": true,
  "compactRows": false,
  "showSceneArt": true
};

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [rules, setRules] = useS(WORLD_RULES);
  const [config, setConfig] = useS({
    mode: "Equilibrado",
    temperature: 0.75,
    ctx: "8K tokens",
    speed: 1.25,
    round: 12,
    narrator: true,
  });
  const [activeIds, setActiveIds] = useS([
    "livia", "caleb", "maya", "augusto", "helena", "rafael", "sistema",
  ]);
  const [selectedId, setSelectedId] = useS("livia");
  const [log, setLog] = useS(INITIAL_LOG);
  const [simRunning, setSimRunning] = useS(true);
  const [query, setQuery] = useS("");

  const selectedChar = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  const decision = useM(() => {
    const c = selectedChar;
    const intentByArch = {
      investigator: "Investigar",
      soldier: "Proteger / observar",
      engineer: "Analisar padrões",
      scholar: "Recuperar memória erudita",
      diplomat: "Negociar / mediar",
      journalist: "Documentar",
      system: "Narrar ambiente",
      guide: "Avaliar rota",
    };
    const rationaleByArch = {
      investigator: "Curiosidade + responsabilidade",
      soldier: "Lealdade + cautela",
      engineer: "Lógica + curiosidade",
      scholar: "Erudição + ceticismo",
      diplomat: "Empatia + carisma",
      journalist: "Observação + ironia",
      system: "Imparcialidade narrativa",
      guide: "Pragmatismo + cautela",
    };
    const actionByArch = {
      investigator: "Analisar símbolo e relacionar com textos antigos.",
      soldier: "Posicionar-se na entrada e checar perímetro.",
      engineer: "Capturar padrão fractal e tentar reconstruir a sequência.",
      scholar: "Cruzar inscrições com a coleção Aethel.",
      diplomat: "Propor abordagem ritual antes de tocar o painel.",
      journalist: "Registrar áudio e fotos das marcas em três ângulos.",
      system: "Descrever mudanças sutis no ambiente.",
      guide: "Avaliar rota de fuga pelo corredor leste.",
    };
    const activeRules = rules.filter((r) => r.on).length;
    const baseConf = 70 + activeRules * 4;
    const tempPen = (config.temperature - 0.5) * 18;
    const conf = Math.max(35, Math.min(99, Math.round(baseConf - tempPen)));
    return {
      intent: intentByArch[c.archetype] || "Avaliar situação",
      rationale: rationaleByArch[c.archetype] || "Equilíbrio interno",
      action: actionByArch[c.archetype] || "Permanecer atento ao contexto.",
      confidence: conf,
    };
  }, [selectedChar, rules, config.temperature]);

  const advanceRound = () => {
    const order = activeIds.filter((id) => id !== "isolda" && id !== "tobias");
    const lastIdx = order.indexOf(log[log.length - 1]?.charId);
    const nextId = order[(lastIdx + 1) % order.length];
    const c = CHARACTERS.find((cc) => cc.id === nextId);
    const responses = CHAR_RESPONSES[nextId] || {};
    const tags = Object.keys(responses);
    const tag = tags[Math.floor(Math.random() * tags.length)] || "fala";
    const list = responses[tag] || ["…"];
    const text = list[Math.floor(Math.random() * list.length)];
    const last = log[log.length - 1];
    const [hh, mm, ss] = (last?.t || "23:47:00").split(":").map(Number);
    const total = hh * 3600 + mm * 60 + ss + 5 + Math.floor(Math.random() * 8);
    const t = [Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    setLog((l) => [...l, { t, charId: nextId, tag, text, isSystem: c.isSystem }]);
    setConfig((cfg) => ({ ...cfg, round: cfg.round + 1 }));
  };

  useE(() => {
    if (!simRunning) return;
    const interval = Math.max(1500, 4500 / config.speed);
    const t = setTimeout(advanceRound, interval);
    return () => clearTimeout(t);
  }, [simRunning, log, config.speed]);

  useE(() => {
    const body = document.querySelector(".sim-log-body");
    if (body) body.scrollTop = body.scrollHeight;
  }, [log]);

  const toggleActive = (id) => {
    setActiveIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    );
  };

  const memoryStats = {
    facts: 32,
    memories: 18,
    summary:
      "O grupo encontrou o dossiê e símbolos antigos. A busca continua. Conhecimento Aethel aparenta ser um aviso, não um convite.",
  };

  useE(() => {
    document.documentElement.style.setProperty("--accent", `oklch(0.78 0.14 ${tweaks.accentHue})`);
    document.documentElement.style.setProperty("--accent-soft", `oklch(0.78 0.14 ${tweaks.accentHue} / 0.18)`);
  }, [tweaks.accentHue]);

  return (
    <div className={"app " + (tweaks.compactRows ? "compact" : "")}>
      <TopBar modelOnline={tweaks.modelOnline} />

      <div className="main">
        <aside className="col col-left">
          <WorldRulesPanel rules={rules} setRules={setRules} />
          <ScenePanel scene={SCENE} />
          <SimConfigPanel config={config} setConfig={setConfig} />
        </aside>

        <main className="col col-center">
          <ActiveCharacters
            chars={CHARACTERS}
            activeIds={activeIds}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onToggle={toggleActive}
            onAdd={() => alert("Adicionar personagem (mock)")}
          />
          <SceneHeader scene={SCENE} />
          <SimulationLog log={log} chars={CHARACTERS} round={config.round} simRunning={simRunning} />
        </main>

        <aside className="col col-right">
          <CharacterRoster
            chars={CHARACTERS}
            activeIds={activeIds}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onToggleActive={toggleActive}
            query={query}
            setQuery={setQuery}
          />
          <MemoryPanel stats={memoryStats} />
          <AIDecisionPanel decision={decision} char={selectedChar} />
        </aside>
      </div>

      <FooterBar
        simRunning={simRunning}
        onToggle={() => setSimRunning((s) => !s)}
        onNext={advanceRound}
        config={config}
        setConfig={setConfig}
        modelOnline={tweaks.modelOnline}
      />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Aparência">
          <TweakSlider
            label="Tom de acento (hue)"
            value={tweaks.accentHue}
            min={0} max={360} step={5}
            onChange={(v) => setTweak("accentHue", v)}
          />
          <TweakToggle
            label="Mostrar arte da cena"
            value={tweaks.showSceneArt}
            onChange={(v) => setTweak("showSceneArt", v)}
          />
          <TweakToggle
            label="Linhas compactas"
            value={tweaks.compactRows}
            onChange={(v) => setTweak("compactRows", v)}
          />
        </TweakSection>
        <TweakSection label="Modelo local">
          <TweakToggle
            label="Modelo online"
            value={tweaks.modelOnline}
            onChange={(v) => setTweak("modelOnline", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
