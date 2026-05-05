function TopBar({ modelOnline }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="logo">
          <svg viewBox="0 0 32 32" width="20" height="20">
            <defs>
              <linearGradient id="logoG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="oklch(0.85 0.13 70)" />
                <stop offset="100%" stopColor="oklch(0.55 0.14 30)" />
              </linearGradient>
            </defs>
            <path
              d="M4 26 L4 6 L10 6 L16 18 L22 6 L28 6 L28 26 L23 26 L23 14 L18 24 L14 24 L9 14 L9 26 Z"
              fill="url(#logoG)"
            />
          </svg>
        </div>
        <div className="topbar-title">
          <span className="topbar-app">Simulador de Personagens</span>
          <span className="topbar-sep">·</span>
          <span className="topbar-mode">IA Local</span>
        </div>
        <div className={"model-pill " + (modelOnline ? "on" : "off")}>
          <span className="pulse-dot" />
          {modelOnline ? "Modelo local online" : "Modelo offline"}
        </div>
      </div>
      <div className="topbar-right">
        <TopBtn icon="settings" label="Configurações" />
        <TopBtn icon="export" label="Exportar" />
        <TopBtn icon="logs" label="Logs" />
        <TopBtn icon="help" label="Ajuda" />
        <div className="window-btns">
          <button><svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3"><line x1="3" y1="11" x2="11" y2="11" /></svg></button>
          <button><svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="3" width="8" height="8" /></svg></button>
          <button><svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3"><line x1="3" y1="3" x2="11" y2="11" /><line x1="11" y1="3" x2="3" y2="11" /></svg></button>
        </div>
      </div>
    </header>
  );
}

function TopBtn({ icon, label }) {
  const icons = {
    settings: <g><circle cx="8" cy="8" r="2" /><path d="M8 1 L8 3 M8 13 L8 15 M1 8 L3 8 M13 8 L15 8 M3 3 L4.5 4.5 M11.5 11.5 L13 13 M3 13 L4.5 11.5 M11.5 4.5 L13 3" /></g>,
    export: <g><path d="M8 2 L8 10 M5 5 L8 2 L11 5" /><path d="M2 11 L2 14 L14 14 L14 11" /></g>,
    logs: <g><line x1="3" y1="4" x2="13" y2="4" /><line x1="3" y1="8" x2="13" y2="8" /><line x1="3" y1="12" x2="9" y2="12" /></g>,
    help: <g><circle cx="8" cy="8" r="6" /><path d="M6 6 Q6 4.5 8 4.5 Q10 4.5 10 6.5 Q10 7.5 8 8 L8 9.5" /><circle cx="8" cy="11.5" r="0.4" fill="currentColor" /></g>,
  };
  return (
    <button className="top-btn">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3">
        {icons[icon]}
      </svg>
      <span>{label}</span>
    </button>
  );
}

function FooterBar({ simRunning, onToggle, onNext, config, setConfig, modelOnline }) {
  const upd = (k, v) => setConfig((c) => ({ ...c, [k]: v }));
  return (
    <footer className="footer">
      <div className="footer-left">
        <button className="primary-btn" onClick={onToggle}>
          {simRunning ? (
            <>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><rect x="3" y="3" width="3.5" height="10" /><rect x="9.5" y="3" width="3.5" height="10" /></svg>
              Pausar
            </>
          ) : (
            <>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M4 3 L13 8 L4 13 Z" /></svg>
              Iniciar simulação
            </>
          )}
        </button>
        <button className="secondary-btn" onClick={onNext}>
          <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M3 3 L11 8 L3 13 Z" /><rect x="11.5" y="3" width="2" height="10" /></svg>
          Próxima rodada
        </button>
      </div>
      <div className="footer-mid">
        <FooterControl label="Velocidade">
          <Slider
            value={config.speed}
            min={0.25}
            max={3}
            step={0.25}
            onChange={(v) => upd("speed", v)}
            rightLabel={config.speed.toFixed(2) + "x"}
          />
        </FooterControl>
        <FooterControl label="Temperatura (criatividade)">
          <Slider
            value={config.temperature}
            min={0}
            max={1.5}
            step={0.05}
            onChange={(v) => upd("temperature", v)}
            rightLabel={config.temperature.toFixed(2)}
          />
        </FooterControl>
        <FooterControl label="Tamanho do contexto">
          <div className="select compact">
            <select value={config.ctx} onChange={(e) => upd("ctx", e.target.value)}>
              <option>4K tokens</option>
              <option>8K tokens</option>
              <option>16K tokens</option>
              <option>32K tokens</option>
            </select>
            <Caret />
          </div>
        </FooterControl>
      </div>
      <div className="footer-right">
        <span className={"footer-status " + (modelOnline ? "on" : "off")}>
          <span className="pulse-dot" />
          {modelOnline ? "Modelo local online" : "Offline"}
        </span>
      </div>
    </footer>
  );
}

function FooterControl({ label, children }) {
  return (
    <div className="footer-control">
      <span className="footer-control-label">{label}</span>
      {children}
    </div>
  );
}

window.TopBar = TopBar;
window.FooterBar = FooterBar;
