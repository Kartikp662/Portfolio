const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #13131a;
    --card: #1a1a24;
    --accent: #00e5c0;
    --accent2: #7c6fff;
    --text: #e8e8f0;
    --muted: #6b6b85;
    --border: #2a2a3a;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  /* ── SHARED ── */
  .pf-section { padding: 1.8rem 2.5rem; border-bottom: 1px solid var(--border); }
  .pf-section-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px; letter-spacing: 2px;
    color: var(--accent2); text-transform: uppercase; margin-bottom: 1.2rem;
  }
  .pf-pill {
    background: rgba(124,111,255,0.1); border: 1px solid rgba(124,111,255,0.2);
    color: #b8b0ff; font-size: 11px; padding: 3px 8px;
    border-radius: 4px; font-family: 'DM Mono', monospace;
  }
  .pf-pill-green {
    background: rgba(0,229,192,0.08); border: 1px solid rgba(0,229,192,0.2);
    color: var(--accent); font-size: 11px; padding: 3px 8px;
    border-radius: 4px; font-family: 'DM Mono', monospace;
  }

  /* ── NAVBAR ── */
  .pf-navbar {
    display: flex; justify-content: space-between; align-items: center;
    padding: 1rem 2.5rem; border-bottom: 1px solid var(--border);
    position: sticky; top: 0; z-index: 100;
    background: rgba(10,10,15,0.85); backdrop-filter: blur(12px);
  }
  .pf-navbar-logo {
    font-family: 'DM Mono', monospace; font-size: 13px; color: var(--accent);
    letter-spacing: 1px; text-decoration: none;
  }
  .pf-navbar-links { display: flex; gap: 1.5rem; }
  .pf-navbar-link {
    font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 1px;
    color: var(--muted); text-decoration: none; text-transform: uppercase;
    transition: color 0.2s;
  }
  .pf-navbar-link:hover { color: var(--accent); }

  /* ── HERO ── */
  .pf-hero {
    padding: 3.5rem 2.5rem 2.5rem;
    border-bottom: 1px solid var(--border);
    position: relative; overflow: hidden;
  }
  .pf-hero::before {
    content: ''; position: absolute; top: -60px; right: -60px;
    width: 280px; height: 280px; border-radius: 50%;
    background: radial-gradient(circle, rgba(0,229,192,0.08) 0%, transparent 70%);
    pointer-events: none;
  }
  .pf-hero::after {
    content: ''; position: absolute; bottom: -40px; left: 40%;
    width: 200px; height: 200px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,111,255,0.07) 0%, transparent 70%);
    pointer-events: none;
  }
  .pf-tag {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(0,229,192,0.08); border: 1px solid rgba(0,229,192,0.2);
    color: var(--accent); font-family: 'DM Mono', monospace;
    font-size: 11px; padding: 4px 10px; border-radius: 4px;
    margin-bottom: 1.2rem; letter-spacing: 0.5px;
  }
  .pf-dot {
    width: 6px; height: 6px; background: var(--accent);
    border-radius: 50%; animation: pf-pulse 2s infinite;
  }
  @keyframes pf-pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
  .pf-name {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2rem, 5vw, 3rem); font-weight: 800;
    line-height: 1.05; letter-spacing: -1px; margin-bottom: 1rem;
    color: var(--text);
  }
  .pf-name-accent {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .pf-bio { font-size: 14px; color: var(--muted); line-height: 1.7; max-width: 520px; font-weight: 300; }
  .pf-contacts { display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap; }
  .pf-chip {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 6px 14px; background: var(--surface); border: 1px solid var(--border);
    border-radius: 100px; font-size: 12px; color: var(--muted);
    font-family: 'DM Mono', monospace; text-decoration: none;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
  }
  .pf-chip:hover { border-color: var(--accent); color: var(--accent); background: rgba(0,229,192,0.05); }

  /* ── SKILLS ── */
  .pf-skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px,1fr)); gap: 10px; }
  .pf-skill-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 10px 14px;
    transition: background 0.2s, transform 0.2s;
  }
  .pf-skill-card:hover { background: var(--card); transform: translateY(-2px); }
  .pf-skill-cat {
    font-size: 9px; font-family: 'DM Mono', monospace; color: var(--muted);
    letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px;
  }
  .pf-skill-items { display: flex; flex-wrap: wrap; gap: 5px; }

  /* ── PROJECTS ── */
  .pf-projects { display: flex; flex-direction: column; gap: 12px; }
  .pf-project-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 1rem 1.2rem;
    display: flex; justify-content: space-between; align-items: flex-start;
    gap: 1rem; transition: border-color 0.2s, background 0.2s;
  }
  .pf-project-card:hover { border-color: rgba(0,229,192,0.3); background: var(--card); }
  .pf-proj-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; margin-bottom: 4px; color: var(--text); }
  .pf-proj-desc { font-size: 12px; color: var(--muted); line-height: 1.5; }
  .pf-proj-badge {
    background: rgba(0,229,192,0.08); border: 1px solid rgba(0,229,192,0.2);
    color: var(--accent); font-size: 10px; font-family: 'DM Mono', monospace;
    padding: 3px 8px; border-radius: 4px; white-space: nowrap; flex-shrink: 0;
  }

  /* ── SOFT SKILLS ── */
  .pf-softskills { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px,1fr)); gap: 8px; }
  .pf-ss-item {
    display: flex; align-items: center; gap: 8px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 10px 14px; font-size: 13px; color: var(--muted);
  }
  .pf-ss-icon { width: 6px; height: 6px; background: var(--accent2); border-radius: 50%; flex-shrink: 0; }

  /* ── FOOTER ── */
  .pf-footer {
    padding: 1.5rem 2.5rem;
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 1rem;
  }
  .pf-footer-text { font-family: 'DM Mono', monospace; font-size: 11px; color: var(--muted); }
  .pf-footer-links { display: flex; gap: 1rem; }
  .pf-footer-link {
    font-family: 'DM Mono', monospace; font-size: 11px;
    color: var(--muted); text-decoration: none; transition: color 0.2s;
  }
  .pf-footer-link:hover { color: var(--accent); }
`;

export default globalStyles;