*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0a0a0a;
  --bg2: #111111;
  --bg3: #1a1a1a;
  --bg4: #222222;
  --bg5: #2a2a2a;
  --text: #f0f0f0;
  --text2: #999;
  --text3: #555;
  --accent: #6366f1;
  --accent2: #4f46e5;
  --accent3: #818cf8;
  --border: #222;
  --border2: #2e2e2e;
  --success: #22c55e;
  --danger: #ef4444;
  --radius: 14px;
  --font: 'DM Sans', system-ui, sans-serif;
  --font-display: 'Sora', system-ui, sans-serif;
}

.light {
  --bg: #f5f5f5;
  --bg2: #ffffff;
  --bg3: #f0f0f0;
  --bg4: #e8e8e8;
  --bg5: #e0e0e0;
  --text: #0a0a0a;
  --text2: #555;
  --text3: #aaa;
  --border: #e5e5e5;
  --border2: #ddd;
}

html, body { height: 100%; }

body {
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
  -webkit-font-smoothing: antialiased;
}

#root { height: 100%; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

input, button { font-family: var(--font); }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

.fade-in { animation: fadeIn 0.35s ease forwards; }

@keyframes dot {
  0%, 80%, 100% { opacity: 0; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1); }
}
