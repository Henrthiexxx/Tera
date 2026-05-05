// Coluna direita: lista de todos os personagens + memória + decisão da IA

function CharacterRoster({ chars, activeIds, selectedId, onSelect, onToggleActive, query, setQuery }) {
  const filtered = chars.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.role.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="panel roster">
      <div className="roster-head">
        <span className="panel-title-text">TODOS OS PERSONAGENS</span>
        <button className="ghost-btn small">
          <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M2 3 L12 3 L9 7 L9 12 L5 10 L5 7 Z" />
          </svg>
        </button>
      </div>
      <div className="search">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="7" cy="7" r="4.5" />
          <line x1="10.5" y1="10.5" x2="14" y2="14" />
        </svg>
        <input
          placeholder="Buscar personagens..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="roster-list">
        {filtered.map((c) => {
          const active = activeIds.includes(c.id);
          const sel = selectedId === c.id;
          return (
            <div
              key={c.id}
              className={"roster-row " + (sel ? "selected " : "") + (active ? "" : "inactive")}
              onClick={() => onSelect(c.id)}
            >
              <CharAvatar char={c} size={40} dim={!active} />
              <div className="roster-info">
                <div className="roster-name">{c.name}</div>
                <div className="roster-role">{c.role}</div>
                <div className="roster-traits">
                  {c.traits.join(" · ")}
                </div>
              </div>
              <button
                className={"toggle-active " + (active ? "on" : "")}
                onClick={(e) => { e.stopPropagation(); onToggleActive(c.id); }}
                title={active ? "Remover da cena" : "Adicionar à cena"}
              >
                <span className={"status-dot " + (active ? c.status : "offline")} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function MemoryPanel({ stats }) {
  return (
    <section className="panel memory">
      <div className="panel-title">
        <span>MEMÓRIA / CONTEXTO</span>
        <button className="ghost-btn">Ver tudo</button>
      </div>
      <div className="mem-row">
        <div className="mem-icon"><Dot color="var(--green)" /></div>
        <div className="mem-text">Fatos relevantes</div>
        <div className="mem-num">{stats.facts}</div>
      </div>
      <div className="mem-row">
        <div className="mem-icon"><Dot color="var(--accent)" /></div>
        <div className="mem-text">Memórias da sessão</div>
        <div className="mem-num">{stats.memories}</div>
      </div>
      <div className="mem-block">
        <div className="mem-block-label">Resumo do contexto</div>
        <div className="mem-block-body">{stats.summary}</div>
      </div>
    </section>
  );
}

function Dot({ color }) {
  return <span className="dot" style={{ background: color }} />;
}

function AIDecisionPanel({ decision, char }) {
  return (
    <section className="panel ai-decision">
      <div className="panel-title accent">
        <span className="ai-title">
          <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M7 1 L9 5 L13 5 L10 8 L11 13 L7 10 L3 13 L4 8 L1 5 L5 5 Z" />
          </svg>
          DECISÃO DA IA LOCAL
        </span>
        <button className="ghost-btn">Configurar</button>
      </div>
      <div className="decision-grid">
        <div className="decision-row">
          <div className="dec-label">Personagem reconhecido</div>
          <div className="dec-value strong">{char.name}</div>
        </div>
        <div className="decision-row">
          <div className="dec-label">Intenção atual</div>
          <div className="dec-value">{decision.intent}</div>
        </div>
        <div className="decision-row">
          <div className="dec-label">Racional</div>
          <div className="dec-value">{decision.rationale}</div>
        </div>
        <div className="decision-row">
          <div className="dec-label">Ação sugerida</div>
          <div className="dec-value">{decision.action}</div>
        </div>
      </div>
      <div className="confidence">
        <div className="confidence-head">
          <span>Confiança da decisão</span>
          <span className="conf-num">{decision.confidence}%</span>
        </div>
        <div className="confidence-bar">
          <div
            className="confidence-fill"
            style={{ width: `${decision.confidence}%` }}
          />
        </div>
      </div>
    </section>
  );
}

window.CharacterRoster = CharacterRoster;
window.MemoryPanel = MemoryPanel;
window.AIDecisionPanel = AIDecisionPanel;
