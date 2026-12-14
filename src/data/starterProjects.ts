import { Lang, WorkspaceFile } from '../types';

export type ProjectPreset = '3d-web' | 'backend-py' | 'uzbek-cli';

export function buildStarterProject(
  lang: Lang,
  preset: ProjectPreset = '3d-web',
  apiKey = 'wk_live_studio_9f4a2c8e1b7d'
): WorkspaceFile[] {
  const copy = {
    uz: {
      title: 'W.Code 3D Kiber Studiya',
      subtitle: 'Uch tilda ishlovchi 3D WebGL + Python Backend loyihasi',
      btnFetch: 'Backend API dan Ma’lumot Olish',
      btnToggle: '3D Aylanishni Boshqarish',
      apiReady: 'API Kalit ulangan',
      pyGreeting: 'Salom W.Code! Python Backend muvaffaqiyatli ishga tushdi.',
      readmeTitle: '# W.Code Uch Tilli Loyiha (O‘zbekcha / Ruscha / Inglizcha)',
      readmeBody: `Bu loyiha **W.Code AI Terminal Studio** da yaratildi.\n\n## Fayllar tuzilishi\n- \`index.html\` — Asosiy 3D web sahifa tuzilmasi\n- \`style.css\` — Zamonaviy qorong‘u obsidian dizayn uslublari\n- \`index.js\` — Three.js 3D sahna va jonli API ulanishi\n- \`my.py\` — Python backend server va ma’lumot tahlili\n- \`server.js\` — Node.js Express backend API\n- \`uzbek_kod.py\` — O‘zbekcha izohlar va o‘zbekcha algoritm namunalari\n\n## Ishga tushirish\nTerminalda quyidagilarni bajaring:\n\`\`\`bash\nls\npython3 my.py\nnode server.js\n\`\`\``,
    },
    ru: {
      title: 'W.Code 3D Кибер Студия',
      subtitle: 'Трехъязычный проект 3D WebGL + Python Backend',
      btnFetch: 'Получить Данные из API',
      btnToggle: 'Управление 3D Вращением',
      apiReady: 'API Ключ подключен',
      pyGreeting: 'Привет W.Code! Python Backend успешно запущен.',
      readmeTitle: '# Трехъязычный проект W.Code (Узб / Рус / Англ)',
      readmeBody: `Этот проект создан в **W.Code AI Terminal Studio**.\n\n## Структура файлов\n- \`index.html\` — Каркас 3D веб-страницы\n- \`style.css\` — Современные стили в темной палитре\n- \`index.js\` — 3D сцена и живое подключение к API\n- \`my.py\` — Python backend сервер и обработка данных\n- \`server.js\` — Node.js Express backend API\n- \`uzbek_kod.py\` — Примеры алгоритмов с комментариями на 3 языках\n\n## Запуск\nВыполните в терминале:\n\`\`\`bash\nls\npython3 my.py\nnode server.js\n\`\`\``,
    },
    en: {
      title: 'W.Code 3D Spatial Studio',
      subtitle: 'Trilingual 3D WebGL + Python Backend Architecture',
      btnFetch: 'Fetch Live Backend Data',
      btnToggle: 'Toggle 3D Orbit',
      apiReady: 'API Key Connected',
      pyGreeting: 'Hello W.Code! Python Backend initialized cleanly.',
      readmeTitle: '# W.Code Trilingual Project (UZ / RU / EN)',
      readmeBody: `This project was built inside **W.Code AI Terminal Studio**.\n\n## File Architecture\n- \`index.html\` — Core 3D web application markup\n- \`style.css\` — Precision dark slate styling\n- \`index.js\` — Interactive 3D canvas & live API connector\n- \`my.py\` — Python backend service and data engine\n- \`server.js\` — Node.js Express REST API\n- \`uzbek_kod.py\` — Trilingual localized Python module\n\n## Run Locally\nExecute in Terminal:\n\`\`\`bash\nls\npython3 my.py\nnode server.js\n\`\`\``,
    },
  }[lang];

  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${copy.title}</title>
</head>
<body>
  <main class="studio-shell">
    <header class="hero-header">
      <p class="kicker">W.CODE · 3D · PYTHON · API</p>
      <h1>${copy.title}</h1>
      <p class="subtitle">${copy.subtitle}</p>
      <div class="actions">
        <button id="fetchApiBtn" class="btn-primary">${copy.btnFetch}</button>
        <button id="toggle3DBtn" class="btn-secondary">${copy.btnToggle}</button>
      </div>
    </header>

    <section class="viewport-wrap">
      <canvas id="scene3d"></canvas>
      <div id="apiResult" class="api-panel">
        <span class="api-status">${copy.apiReady}: <code>${apiKey.slice(0, 14)}...</code></span>
      </div>
    </section>
  </main>
</body>
</html>`;

  const css = `/* ${copy.title} — ${lang.toUpperCase()} */
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: radial-gradient(circle at top right, #0f172a 0%, #070b12 70%);
  color: #f8fafc;
  min-height: 100vh;
  padding: 2rem;
}

.studio-shell {
  max-width: 980px;
  margin: 0 auto;
  display: grid;
  gap: 1.5rem;
}

.kicker {
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  color: #38bdf8;
  margin-bottom: 0.5rem;
}

h1 {
  font-size: clamp(1.75rem, 3.5vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #94a3b8;
  line-height: 1.6;
  max-width: 60ch;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

button {
  cursor: pointer;
  border-radius: 0.5rem;
  padding: 0.65rem 1.25rem;
  font-weight: 600;
  font-size: 0.875rem;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

button:hover { transform: translateY(-1px); }

.btn-primary {
  background: #06b6d4;
  color: #082f49;
  border: none;
}

.btn-secondary {
  background: rgba(255,255,255,0.06);
  color: #e2e8f0;
  border: 1px solid rgba(148,163,184,0.25);
}

.viewport-wrap {
  position: relative;
  border-radius: 0.75rem;
  border: 1px solid rgba(148,163,184,0.18);
  background: #0b1120;
  overflow: hidden;
}

#scene3d {
  width: 100%;
  height: 320px;
  display: block;
}

.api-panel {
  padding: 1rem 1.25rem;
  border-top: 1px solid rgba(148,163,184,0.14);
  font-family: monospace;
  font-size: 0.82rem;
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.85);
}`;

  const js = `// ${copy.title} — Interactive 3D & Live API Connector (${lang.toUpperCase()})
const WCODE_API_KEY = "${apiKey}";
const canvas = document.getElementById("scene3d");
const ctx = canvas ? canvas.getContext("2d") : null;
const apiResult = document.getElementById("apiResult");

let spinning = true;
let angle = 0;

// 3D Isometric Cube & Wireframe Projection Engine
const vertices = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1,  1], [1, -1,  1], [1, 1,  1], [-1, 1,  1]
];
const edges = [
  [0,1],[1,2],[2,3],[3,0],
  [4,5],[5,6],[6,7],[7,4],
  [0,4],[1,5],[2,6],[3,7]
];

function render3D() {
  if (!canvas || !ctx) return;
  canvas.width = canvas.clientWidth * window.devicePixelRatio;
  canvas.height = canvas.clientHeight * window.devicePixelRatio;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (spinning) angle += 0.015;

  const project = ([x, y, z], scale) => {
    const cosY = Math.cos(angle), sinY = Math.sin(angle);
    const cosX = Math.cos(angle * 0.6), sinX = Math.sin(angle * 0.6);
    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;
    const ry = y * cosX - rz * sinX;
    const fz = y * sinX + rz * cosX + 4.2;
    const factor = (scale * Math.min(w, h)) / fz;
    return [w / 2 + rx * factor, h / 2 + ry * factor];
  };

  // Outer 3D Crystal Frame
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2 * window.devicePixelRatio;
  edges.forEach(([a, b]) => {
    const [x1, y1] = project(vertices[a], 1.15);
    const [x2, y2] = project(vertices[b], 1.15);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  // Inner Golden Core
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 1.5 * window.devicePixelRatio;
  edges.forEach(([a, b]) => {
    const [x1, y1] = project(vertices[a], 0.58);
    const [x2, y2] = project(vertices[b], 0.58);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  requestAnimationFrame(render3D);
}

render3D();

document.getElementById("toggle3DBtn")?.addEventListener("click", () => {
  spinning = !spinning;
});

document.getElementById("fetchApiBtn")?.addEventListener("click", async () => {
  if (!apiResult) return;
  apiResult.textContent = "Loading /api/sandbox/demo-data ...";
  try {
    const res = await fetch("/api/sandbox/demo-data", {
      headers: { "x-wcode-key": WCODE_API_KEY }
    });
    const data = await res.json();
    apiResult.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    apiResult.textContent = "API Error: " + err.message;
  }
});`;

  const py = `# ${copy.title} — Python Backend (my.py)
import os
import json
from datetime import datetime

# ${lang === 'uz' ? 'API kalitni .env muhitidan o‘qish' : lang === 'ru' ? 'Чтение API ключа из .env' : 'Load API key from .env'}
WCODE_API_KEY = os.getenv("WCODE_API_KEY", "${apiKey}")

def salom_ber(ism: str = "Dasturchi") -> dict:
    """${copy.pyGreeting}"""
    return {
        "xabar": "${copy.pyGreeting}",
        "foydalanuvchi": ism,
        "til": "${lang}",
        "api_ulanish": True,
        "vaqt": datetime.utcnow().isoformat()
    }

def hisobla_3d_vektor(x: float, y: float, z: float) -> dict:
    uzunlik = round((x**2 + y**2 + z**2) ** 0.5, 4)
    return {"x": x, "y": y, "z": z, "norma": uzunlik}

if __name__ == "__main__":
    natija = salom_ber("${lang === 'uz' ? 'Jigar' : lang === 'ru' ? 'Разработчик' : 'Developer'}")
    vektor = hisobla_3d_vektor(3.0, 4.0, 12.0)
    print(json.dumps({"backend": natija, "vektor_3d": vektor}, ensure_ascii=False, indent=2))
`;

  const serverJs = `// Node.js Express Backend (server.js) — ${lang.toUpperCase()}
import express from "express";

const app = express();
app.use(express.json());

const PROJECT_KEY = process.env.WCODE_API_KEY || "${apiKey}";

app.get("/api/v1/status", (req, res) => {
  const key = req.headers["x-wcode-key"];
  if (key !== PROJECT_KEY) {
    return res.status(401).json({ error: "Unauthorized API Key" });
  }
  res.json({
    ok: true,
    engine: "W.Code Express Backend",
    language: "${lang}",
    message: "${copy.pyGreeting}"
  });
});

app.listen(4000, () => {
  console.log("Backend listening on http://localhost:4000");
});
`;

  const apiRoutesPy = `# Python FastAPI / Flask Backend Routes (api_routes.py)
# ${lang === 'uz' ? 'Uch tilli API marshrutlari' : lang === 'ru' ? 'Трехъязычные API маршруты' : 'Trilingual API routes'}

ROUTES = [
    {"method": "GET", "path": "/api/sandbox/demo-data", "auth": "x-wcode-key"},
    {"method": "POST", "path": "/api/sandbox/ai-proxy", "auth": "x-wcode-key"},
    {"method": "GET", "path": "/api/v1/status", "auth": "Bearer / x-wcode-key"},
]

def check_health():
    return {"status": "healthy", "routes": len(ROUTES), "lang": "${lang}"}

if __name__ == "__main__":
    print(check_health())
`;

  const uzbekKodPy = `# O'zbekcha Dasturlash Moduli (uzbek_kod.py)
# Ushbu fayl o'zbek, rus va ingliz tillarida o'rganish uchun yozilgan

def royxatni_sarala(sonlar):
    """Sonlarni o'sish tartibida saralaydi (Sorting)"""
    return sorted(sonlar)

def foydalanuvchi_haqida(ism, kasb, til="${lang}"):
    lugat = {
        "uz": f"Salom {ism}! Sizning yo'nalishingiz: {kasb}.",
        "ru": f"Привет {ism}! Ваше направление: {kasb}.",
        "en": f"Hello {ism}! Your track: {kasb}."
    }
    return lugat.get(til, lugat["uz"])

if __name__ == "__main__":
    print(foydalanuvchi_haqida("Azizbek", "Full-Stack & 3D AI"))
    print("Saralangan:", royxatni_sarala([42, 7, 19, 3, 108]))
`;

  const envFile = `# W.Code Project Environment Configuration
WCODE_API_KEY=${apiKey}
WCODE_ENDPOINT=/api/sandbox/demo-data
WCODE_AI_PROXY=/api/sandbox/ai-proxy
APP_LANG=${lang}
RENDER_PROFILE=3D-PBR-16K
`;

  const readme = `${copy.readmeTitle}\n\n${copy.readmeBody}\n`;

  if (preset === 'backend-py') {
    return [
      { name: 'my.py', language: 'python', content: py },
      { name: 'api_routes.py', language: 'python', content: apiRoutesPy },
      { name: 'server.js', language: 'javascript', content: serverJs },
      { name: 'index.html', language: 'html', content: html },
      { name: 'style.css', language: 'css', content: css },
      { name: 'index.js', language: 'javascript', content: js },
      { name: '.env', language: 'env', content: envFile },
      { name: 'README.md', language: 'markdown', content: readme },
    ];
  }

  if (preset === 'uzbek-cli') {
    return [
      { name: 'uzbek_kod.py', language: 'python', content: uzbekKodPy },
      { name: 'my.py', language: 'python', content: py },
      { name: 'index.html', language: 'html', content: html },
      { name: 'index.js', language: 'javascript', content: js },
      { name: 'style.css', language: 'css', content: css },
      { name: 'server.js', language: 'javascript', content: serverJs },
      { name: 'api_routes.py', language: 'python', content: apiRoutesPy },
      { name: '.env', language: 'env', content: envFile },
      { name: 'README.md', language: 'markdown', content: readme },
    ];
  }

  return [
    { name: 'index.html', language: 'html', content: html },
    { name: 'style.css', language: 'css', content: css },
    { name: 'index.js', language: 'javascript', content: js },
    { name: 'my.py', language: 'python', content: py },
    { name: 'README.md', language: 'markdown', content: readme },
    { name: 'server.js', language: 'javascript', content: serverJs },
    { name: 'api_routes.py', language: 'python', content: apiRoutesPy },
    { name: 'uzbek_kod.py', language: 'python', content: uzbekKodPy },
    { name: '.env', language: 'env', content: envFile },
  ];
}
