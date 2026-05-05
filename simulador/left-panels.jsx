// Painéis laterais esquerdos: Regras do Mundo, Cenário, Configuração

function PanelTitle({ title, action, onAction }) {
  return (
    <div className="panel-title">
      <span>{title}</span>
      {action && (
        <button className="ghost-btn" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}

function WorldRulesPanel({ rules, setRules }) {
  const toggle = (id) =>
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, on: !r.on } : r)));

  return (
    <section className="panel">
      <PanelTitle title="REGRAS DO MUNDO" action="Editar" />
      <p className="panel-sub">
        Diretrizes que moldam o comportamento e os limites.
      </p>
      <ul className="rules">
        {rules.map((r) => (
          <li key={r.id} onClick={() => toggle(r.id)}>
            <span className={"check " + (r.on ? "on" : "")}>
              {r.on && (
                <svg viewBox="0 0 12 12" width="10" height="10">
                  <path
                    d="M2 6.5 L5 9 L10 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span className={r.on ? "rule-text" : "rule-text off"}>{r.text}</span>
          </li>
        ))}
      </ul>
      <button className="link-btn">+ Adicionar regra</button>
    </section>
  );
}

function ScenePanel({ scene }) {
  return (
    <section className="panel">
      <PanelTitle title="CENÁRIO ATUAL" action="Editar" />
      <div className="scene-head">
        <div className="scene-icon">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 21 L21 21" />
            <path d="M5 21 L5 10 L12 5 L19 10 L19 21" />
            <rect x="9" y="14" width="6" height="7" />
          </svg>
        </div>
        <div className="scene-title">{scene.title}</div>
      </div>
      <p className="scene-desc">{scene.description}</p>
      <dl className="kv">
        <div><dt>Local</dt><dd>{scene.location}</dd></div>
        <div><dt>Clima</dt><dd>{scene.weather}</dd></div>
        <div><dt>Tempo</dt><dd>{scene.time}</dd></div>
      </dl>
    </section>
  );
}

function SimConfigPanel({ config, setConfig }) {
  const upd = (k, v) => setConfig((c) => ({ ...c, [k]: v }));
  return (
    <section className="panel">
      <PanelTitle title="CONFIGURAÇÃO DA SIMULAÇÃO" />

      <label className="field">
        <span className="field-label">Modo de simulação</span>
        <div className="select">
          <select value={config.mode} onChange={(e) => upd("mode", e.target.value)}>
            <option>Equilibrado</option>
            <option>Cinematográfico</option>
            <option>Realista</option>
            <option>Caótico</option>
          </select>
          <Caret />
        </div>
      </label>

      <label className="field">
        <span className="field-label">Temperatura (criatividade)</span>
        <Slider
          value={config.temperature}
          min={0}
          max={1.5}
          step={0.05}
          onChange={(v) => upd("temperature", v)}
          rightLabel={config.temperature.toFixed(2)}
        />
      </label>

      <label className="field">
        <span className="field-label">Tamanho do contexto</span>
        <div className="select">
          <select value={config.ctx} onChange={(e) => upd("ctx", e.target.value)}>
            <option>4K tokens</option>
            <option>8K tokens</option>
            <option>16K tokens</option>
            <option>32K tokens</option>
          </select>
          <Caret />
        </div>
      </label>

      <label className="field">
        <span className="field-label">Velocidade da simulação</span>
        <Slider
          value={config.speed}
          min={0.25}
          max={3}
          step={0.25}
          onChange={(v) => upd("speed", v)}
          rightLabel={config.speed.toFixed(2) + "x"}
        />
      </label>

      <div className="field row">
        <span className="field-label">Rodada atual</span>
        <div className="num-stepper">
          <button onClick={() => upd("round", Math.max(1, config.round - 1))}>−</button>
          <span>{config.round}</span>
          <button onClick={() => upd("round", config.round + 1)}>+</button>
        </div>
      </div>

      <div className="field row">
        <span className="field-label">Modo de narrador</span>
        <Switch
          on={config.narrator}
          onChange={(v) => upd("narrator", v)}
          rightLabel={config.narrator ? "Ativo" : "Off"}
        />
      </div>
    </section>
  );
}

function Slider({ value, min, max, step, onChange, rightLabel }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{
          background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, var(--track) ${pct}%, var(--track) 100%)`,
        }}
      />
      {rightLabel != null && <span className="slider-value">{rightLabel}</span>}
    </div>
  );
}

function Switch({ on, onChange, rightLabel }) {
  return (
    <div className="switch-wrap">
      <button
        className={"switch " + (on ? "on" : "")}
        onClick={() => onChange(!on)}
        aria-pressed={on}
      >
        <span className="thumb" />
      </button>
      {rightLabel && <span className="switch-label">{rightLabel}</span>}
    </div>
  );
}

function Caret() {
  return (
    <svg className="caret" viewBox="0 0 12 12" width="10" height="10">
      <path d="M2 4 L6 8 L10 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

window.WorldRulesPanel = WorldRulesPanel;
window.ScenePanel = ScenePanel;
window.SimConfigPanel = SimConfigPanel;
window.Slider = Slider;
window.Switch = Switch;
window.PanelTitle = PanelTitle;
window.Caret = Caret;
