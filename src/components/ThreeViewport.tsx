import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Code2 } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { Lang, Scene3DConfig } from '../types';

interface ThreeViewportProps {
  lang: Lang;
  config: Scene3DConfig;
  onChangeConfig: (next: Scene3DConfig) => void;
  onInject3DToWCode: (html: string, js: string) => void;
  compact?: boolean;
}

function detectSoftwareWebGL(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

export const ThreeViewport: React.FC<ThreeViewportProps> = ({
  lang,
  config,
  onChangeConfig,
  onInject3DToWCode,
  compact = false,
}) => {
  const t = UI_TEXT[lang];
  const mountRef = useRef<HTMLDivElement | null>(null);
  const configRef = useRef<Scene3DConfig>(config);
  configRef.current = config;

  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [injectedBanner, setInjectedBanner] = useState(false);

  const rebuildGroupRef = useRef<((cfg: Scene3DConfig) => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d16);
    scene.fog = new THREE.FogExp2(0x090d16, 0.045);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4.5, 3.2, 5.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // 3-Point Studio Lighting + Ground Contact
    const hemi = new THREE.HemisphereLight(0xbbe6ff, 0x0f172a, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.4);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Subtle ground grid + contact disc
    const grid = new THREE.GridHelper(16, 24, 0x1e293b, 0x111827);
    grid.position.y = -0.02;
    scene.add(grid);

    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b1120,
      roughness: 0.78,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 1.35, 0);
    controls.minDistance = 2.6;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.49;

    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);

    const partList: { mesh: THREE.Object3D; basePos: THREE.Vector3; explodeDir: THREE.Vector3 }[] = [];

    const clearAssembly = () => {
      partList.length = 0;
      while (assemblyGroup.children.length > 0) {
        const child = assemblyGroup.children[0];
        assemblyGroup.remove(child);
        child.traverse((obj) => {
          const m = obj as THREE.Mesh;
          if (m.geometry) m.geometry.dispose();
          if (m.material) {
            if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
            else m.material.dispose();
          }
        });
      }
    };

    const buildAssembly = (cfg: Scene3DConfig) => {
      clearAssembly();

      const accent = new THREE.Color(cfg.accentHex || '#06B6D4');
      const finishBaseColor =
        cfg.finish === 'titanium' ? 0x94a3b8 : cfg.finish === 'sapphire' ? 0x1d4ed8 : 0x1e293b;
      const finishMetalness = cfg.finish === 'titanium' ? 0.92 : cfg.finish === 'sapphire' ? 0.45 : 0.75;
      const finishRoughness = cfg.finish === 'titanium' ? 0.22 : cfg.finish === 'sapphire' ? 0.12 : 0.35;

      const primaryMat = new THREE.MeshPhysicalMaterial({
        color: finishBaseColor,
        metalness: finishMetalness,
        roughness: finishRoughness,
        clearcoat: 0.9,
        wireframe: cfg.wireframe,
      });

      const accentMat = new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.35,
        metalness: 0.3,
        roughness: 0.65,
        wireframe: cfg.wireframe,
      });

      const matteChassisMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.25,
        roughness: 0.85,
        wireframe: cfg.wireframe,
      });

      const addPart = (mesh: THREE.Object3D, x: number, y: number, z: number, ex: number, ey: number, ez: number) => {
        mesh.position.set(x, y, z);
        mesh.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) {
            m.castShadow = !isSoftwareGl;
            m.receiveShadow = !isSoftwareGl;
          }
        });
        assemblyGroup.add(mesh);
        partList.push({
          mesh,
          basePos: new THREE.Vector3(x, y, z),
          explodeDir: new THREE.Vector3(ex, ey, ez),
        });
      };

      // Base pedestal (grounded at y=0)
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.65, 0.24, 32), matteChassisMat);
      addPart(pedestal, 0, 0.12, 0, 0, -0.25, 0);

      const collar = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 16, 48), primaryMat);
      collar.rotation.x = Math.PI / 2;
      addPart(collar, 0, 0.28, 0, 0, -0.1, 0);

      if (cfg.preset === 'quantum-core') {
        const innerKnot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.62, 0.18, 128, 24), primaryMat);
        addPart(innerKnot, 0, 1.45, 0, 0, 0.5, 0);

        const coreSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), accentMat);
        addPart(coreSphere, 0, 1.45, 0, 0, 1.2, 0);

        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2;
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), matteChassisMat);
          addPart(pillar, Math.cos(angle) * 1.15, 1.1, Math.sin(angle) * 1.15, Math.cos(angle) * 0.9, 0.2, Math.sin(angle) * 0.9);
        }
      } else if (cfg.preset === 'cyber-city') {
        const heights = [1.8, 1.25, 2.35, 1.5, 0.95, 1.95];
        const coords = [
          [-0.75, -0.5],
          [0.75, -0.5],
          [0, 0],
          [-0.65, 0.7],
          [0.7, 0.65],
          [0, -0.85],
        ];
        coords.forEach(([cx, cz], idx) => {
          const h = heights[idx];
          const tower = new THREE.Mesh(new THREE.BoxGeometry(0.46, h, 0.46), idx === 2 ? primaryMat : matteChassisMat);
          addPart(tower, cx, 0.24 + h / 2, cz, cx * 0.85, idx * 0.2, cz * 0.85);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.5), accentMat);
          addPart(cap, cx, 0.28 + h, cz, cx * 0.95, 0.45 + idx * 0.25, cz * 0.95);
        });
      } else if (cfg.preset === 'orbital-prism') {
        const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), primaryMat);
        addPart(prism, 0, 1.55, 0, 0, 0.7, 0);
        for (let r = 0; r < 3; r++) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95 + r * 0.28, 0.035, 12, 64), r === 1 ? accentMat : primaryMat);
          ring.rotation.set(r * 0.55, r * 0.75, 0);
          addPart(ring, 0, 1.55, 0, (r - 1) * 0.7, r * 0.35, 0);
        }
      } else {
        // neural-lattice
        const centerNode = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 0), accentMat);
        addPart(centerNode, 0, 1.55, 0, 0, 0.8, 0);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), primaryMat);
          const nx = Math.cos(a) * 1.1;
          const ny = 1.45 + Math.sin(a * 2) * 0.35;
          const nz = Math.sin(a) * 1.1;
          addPart(node, nx, ny, nz, nx * 0.75, (i % 2 === 0 ? 1 : -1) * 0.3, nz * 0.75);
        }
      }
    };

    rebuildGroupRef.current = buildAssembly;
    buildAssembly(configRef.current);

    let currentExplode = configRef.current.explode;
    let frameId = 0;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const cfg = configRef.current;

      assemblyGroup.rotation.y += delta * cfg.rotationSpeed;
      currentExplode = THREE.MathUtils.damp(currentExplode, cfg.explode, 6, delta);

      for (const p of partList) {
        p.mesh.position.set(
          p.basePos.x + p.explodeDir.x * currentExplode,
          p.basePos.y + p.explodeDir.y * currentExplode,
          p.basePos.z + p.explodeDir.z * currentExplode
        );
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      clearAssembly();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    rebuildGroupRef.current?.(config);
  }, [config.preset, config.accentHex, config.wireframe, config.finish]);

  const handleInjectCode = () => {
    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>W.Code 3D PBR Scene (${config.preset})</title>
  <style>
    html, body { margin: 0; height: 100%; background: #090d16; overflow: hidden; font-family: system-ui, sans-serif; color: #f8fafc; }
    #hud { position: fixed; top: 16px; left: 16px; padding: 10px 14px; background: rgba(15,23,42,0.85); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; font-size: 13px; }
  </style>
</head>
<body>
  <div id="hud">W.Code 3D Engine · ${config.preset} · ${config.finish}</div>
  <script type="module" src="./index.js"></script>
</body>
</html>`;

    const js = `// Three.js 3D PBR Scene generated by W.Code Studio (${lang.toUpperCase()})
import * as THREE from "https://esm.sh/three@0.175.0";
import { OrbitControls } from "https://esm.sh/three@0.175.0/examples/jsm/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090d16);
scene.fog = new THREE.FogExp2(0x090d16, 0.045);

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.set(4.5, 3.2, 5.4);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

scene.add(new THREE.HemisphereLight(0xbbe6ff, 0x0f172a, 0.9));
const key = new THREE.DirectionalLight(0xfff1d6, 2.4);
key.position.set(5, 8, 5);
scene.add(key);

const mat = new THREE.MeshPhysicalMaterial({
  color: "${config.accentHex}",
  metalness: 0.78,
  roughness: 0.2,
  clearcoat: 1.0,
  wireframe: ${config.wireframe}
});

const mesh = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.28, 160, 28), mat);
scene.add(mesh);

function animate() {
  mesh.rotation.y += ${Math.max(0.005, config.rotationSpeed * 0.015).toFixed(4)};
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});`;

    onInject3DToWCode(html, js);
    setInjectedBanner(true);
    setTimeout(() => setInjectedBanner(false), 3000);
  };

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-slate-800 bg-[#090D16] ${compact ? 'h-[420px]' : 'h-[560px]'}`}>
      {/* Isolated WebGL mount container */}
      <div ref={mountRef} className="h-full w-full" />

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#090D16] text-sm text-slate-300">
          WebGL context paused — restoring 3D viewport...
        </div>
      )}

      {/* Minimal Top-Left Label (Static, zero pulsing dots) */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-lg border border-slate-800 bg-[#0B0F17]/90 px-3 py-1.5 text-xs text-slate-200">
        <span className="font-semibold">{t.studio3d.title}</span>
        <span className="mx-2 text-slate-500">·</span>
        <span className="font-mono text-cyan-300">{t.studio3d.presets[config.preset]}</span>
      </div>

      {/* Top-Right Direct Inject CTA */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={handleInjectCode}
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0"
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>{injectedBanner ? t.studio3d.injectedMsg : t.studio3d.injectCode}</span>
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 z-10 w-[94%] max-w-[820px] -translate-x-1/2 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1 rounded-t-md border border-slate-700/80 bg-[#0F172A]/95 px-3 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
        >
          {dockCollapsed ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          <span>{dockCollapsed ? t.studio3d.showControls : t.studio3d.hideControls}</span>
        </button>

        {!dockCollapsed && (
          <div className="w-full rounded-xl border border-slate-700/80 bg-[#0F172A]/95 p-3 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Preset Selector */}
              <div className="flex items-center gap-1.5">
                {(['quantum-core', 'cyber-city', 'orbital-prism', 'neural-lattice'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => onChangeConfig({ ...config, preset: p })}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      config.preset === p
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {t.studio3d.presets[p]}
                  </button>
                ))}
              </div>

              {/* Finish Selector */}
              <div className="flex items-center gap-1.5">
                {(['obsidian', 'titanium', 'sapphire'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onChangeConfig({ ...config, finish: f })}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      config.finish === f
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {t.studio3d.finishes[f]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-2.5 text-xs text-slate-300">
              <label className="flex items-center gap-2">
                <span>{t.studio3d.explodeLabel}</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={config.explode}
                  onChange={(e) => onChangeConfig({ ...config, explode: Number(e.target.value) })}
                  className="w-24 accent-cyan-400"
                />
              </label>

              <label className="flex items-center gap-2">
                <span>{t.studio3d.speedLabel}</span>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={0.1}
                  value={config.rotationSpeed}
                  onChange={(e) => onChangeConfig({ ...config, rotationSpeed: Number(e.target.value) })}
                  className="w-24 accent-cyan-400"
                />
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.wireframe}
                  onChange={(e) => onChangeConfig({ ...config, wireframe: e.target.checked })}
                  className="accent-cyan-400"
                />
                <span>{t.studio3d.wireframe}</span>
              </label>

              <div className="ml-auto flex items-center gap-1.5">
                {['#06B6D4', '#F59E0B', '#38BDF8', '#10B981'].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Color ${hex}`}
                    onClick={() => onChangeConfig({ ...config, accentHex: hex })}
                    className={`h-5 w-5 rounded-full border ${
                      config.accentHex === hex ? 'border-white scale-110' : 'border-slate-600'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
