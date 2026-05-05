// Coluna central: personagens ativos, cabeçalho de cena, log de simulação

function ActiveCharacters({ chars, activeIds, selectedId, onToggle, onSelect, onAdd }) {
  return (
    <section className="active-chars">
      <div className="active-chars-head">PERSONAGENS ATIVOS NA CENA</div>
      <div className="active-chars-row">
        {chars
          .filter((c) => activeIds.includes(c.id))
          .map((c) => (
            <button
              key={c.id}
              className={"active-card " + (selectedId === c.id ? "selected" : "")}
              onClick={() => onSelect(c.id)}
              title="Clique para selecionar"
            >
              <div className="active-avatar">
                <CharAvatar char={c} size={64} />
                <span
                  className={"status-dot " + c.status}
                  title={c.status}
                />
              </div>
              <div className="active-name">{c.name}</div>
            </button>
          ))}
        <button className="active-card add" onClick={onAdd}>
          <div className="add-circle">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
          <div className="active-name muted">Adicionar</div>
        </button>
      </div>
    </section>
  );
}

function SceneHeader({ scene }) {
  return (
    <section className="scene-header">
      <div className="scene-header-art">
        <svg viewBox="0 0 600 120" preserveAspectRatio="none" width="100%" height="100%">
          <defs>
            <linearGradient id="sceneArt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.18 0.04 60)" />
              <stop offset="50%" stopColor="oklch(0.32 0.09 50)" />
              <stop offset="100%" stopColor="oklch(0.16 0.03 30)" />
            </linearGradient>
            <radialGradient id="sceneGlow" cx="50%" cy="60%" r="50%">
              <stop offset="0%" stopColor="oklch(0.85 0.13 70)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="oklch(0.2 0.04 50)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="120" fill="url(#sceneArt)" />
          {[80, 160, 440, 520].map((x, i) => (
            <g key={i} opacity="0.55">
              <rect x={x} y="20" width="22" height="100" fill="oklch(0.12 0.02 50)" />
              <rect x={x - 4} y="18" width="30" height="6" fill="oklch(0.22 0.04 50)" />
              <rect x={x - 4} y="114" width="30" height="6" fill="oklch(0.22 0.04 50)" />
            </g>
          ))}
          <path d="M240 120 Q240 35 300 35 Q360 35 360 120 Z" fill="oklch(0.1 0.02 40)" />
          <ellipse cx="300" cy="100" rx="60" ry="50" fill="url(#sceneGlow)" />
          {Array.from({ length: 30 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 47) % 600}
              cy={(i * 31) % 120}
              r={(i % 3) * 0.4 + 0.4}
              fill="oklch(0.95 0.08 80)"
              opacity={0.15 + (i % 5) * 0.05}
            />
          ))}
        </svg>
      </div>
      <div className="scene-header-content">
        <div className="scene-header-title">
          <span className="scene-header-eyebrow">CENA EM EXECUÇÃO</span>
          <h2>{scene.title.toUpperCase()}</h2>
        </div>
        <button className="link-btn outline">
          Ver mapa / cena
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 2 L10 2 L10 8" />
            <path d="M10 2 L4 8" />
          </svg>
        </button>
      </div>
      <div className="scene-meta-row">
        <SceneMeta icon="loc" label="Local" value={scene.location} />
        <SceneMeta icon="climate" label="Clima" value={scene.weather} />
        <SceneMeta icon="time" label="Tempo" value={scene.time} />
      </div>
    </section>
  );
}

function SceneMeta({ icon, label, value }) {
  const icons = {
    loc: (
      <path d="M8 2 C5 2 3 4 3 7 C3 11 8 14 8 14 C8 14 13 11 13 7 C13 4 11 2 8 2 Z M8 5.5 A1.5 1.5 0 1 0 8 8.5 A1.5 1.5 0 1 0 8 5.5 Z" />
    ),
    climate: (
      <g>
        <circle cx="5.5" cy="9" r="2.5" />
        <path d="M5.5 6.5 L5.5 4 M3 9 L1 9 M5.5 11.5 L5.5 13 M8 9 L10 9 M3.5 7 L2 5.5 M7.5 7 L9 5.5" />
      </g>
    ),
    time: (
      <g>
        <circle cx="8" cy="8" r="6" />
        <path d="M8 4 L8 8 L11 9.5" />
      </g>
    ),
  };
  return (
    <div className="scene-meta">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3">
        {icons[icon]}
      </svg>
      <div>
        <div className="scene-meta-label">{label}</div>
        <div className="scene-meta-value">{value}</div>
      </div>
    </div>
  );
}

function SimulationLog({ log, chars, round, simRunning }) {
  const charById = Object.fromEntries(chars.map((c) => [c.id, c]));
  return (
    <section className="sim-log">
      <div className="sim-log-head">
        <span className="round-pill">RODADA {round} · {log.length ? log[log.length - 1].t : "--:--:--"}</span>
        <span className={"sim-status " + (simRunning ? "running" : "paused")}>
          <span className="pulse" />
          {simRunning ? "Simulação em andamento" : "Simulação pausada"}
        </span>
      </div>
      <div className="sim-log-body">
        {log.map((entry, i) => {
          const c = charById[entry.charId] || {};
          const tagInfo = TAG_VARIANTS[entry.tag] || { color: "var(--fg-3)", label: entry.tag };
          return (
            <div className="log-row" key={i}>
              <div className="log-time">{entry.t}</div>
              <div className="log-avatar">
                <CharAvatar char={c} size={36} />
              </div>
              <div className="log-content">
                <div className="log-name">
                  {c.isSystem && (
                    <svg className="sys-bolt" viewBox="0 0 16 16" width="11" height="11" fill="currentColor">
                      <path d="M9 1 L3 9 L7 9 L6 15 L13 6 L8 6 Z" />
                    </svg>
                  )}
                  <span>{c.name}</span>
                  <span
                    className="log-tag"
                    style={{ "--tag-color": tagInfo.color }}
                  >
                    {tagInfo.label}
                  </span>
                </div>
                <div className={"log-text " + (c.isSystem ? "sys" : "")}>
                  {entry.text}
                </div>
              </div>
              <div className="log-actions">
                <IconBtn icon="bookmark" />
                <IconBtn icon="branch" />
                <IconBtn icon="more" />
              </div>
            </div>
          );
        })}
        {simRunning && <TypingIndicator />}
      </div>
    </section>
  );
}

function TypingIndicator() {
  return (
    <div className="typing">
      <span></span><span></span><span></span>
      <em>processando rodada localmente...</em>
    </div>
  );
}

function IconBtn({ icon }) {
  const icons = {
    bookmark: <path d="M4 2 L12 2 L12 14 L8 11 L4 14 Z" />,
    branch: <g><circle cx="4" cy="4" r="1.5" /><circle cx="12" cy="4" r="1.5" /><circle cx="8" cy="13" r="1.5" /><path d="M4 5.5 L4 9 Q4 11 6.5 11.5 M12 5.5 L12 9 Q12 11 9.5 11.5" /></g>,
    more: <g><circle cx="4" cy="8" r="1.2" /><circle cx="8" cy="8" r="1.2" /><circle cx="12" cy="8" r="1.2" /></g>,
  };
  return (
    <button className="icon-btn">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2">
        {icons[icon]}
      </svg>
    </button>
  );
}

window.ActiveCharacters = ActiveCharacters;
window.SceneHeader = SceneHeader;
window.SimulationLog = SimulationLog;
