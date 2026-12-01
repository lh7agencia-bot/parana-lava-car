import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  buildDetailCarRig,
  CarRig,
  DETAILING_FINISHES,
  DetailingFinishId,
  PAINT_COLORS,
} from '../three/carModel';
import {
  createContactShadowTexture,
  createStudioFloorTexture,
} from '../three/proceduralTextures';

interface CameraPreset {
  id: 'geral' | 'capo' | 'rodas' | 'traseira';
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'geral',
    label: 'Visão Geral',
    position: [-3.9, 1.75, 3.85],
    target: [0, 0.52, 0],
  },
  {
    id: 'capo',
    label: 'Capô & Brilho',
    position: [-2.75, 1.45, 1.55],
    target: [-1.15, 0.65, 0],
  },
  {
    id: 'rodas',
    label: 'Rodas & Caixas',
    position: [-1.45, 0.72, 2.75],
    target: [-1.25, 0.36, 0.55],
  },
  {
    id: 'traseira',
    label: 'Traseira',
    position: [3.8, 1.5, 2.85],
    target: [0.35, 0.55, 0],
  },
];

// Pre-allocated scratch math helpers (zero per-frame GC allocations)
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _dropDummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function DetailingStudio3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [activeFinish, setActiveFinish] =
    useState<DetailingFinishId>('vitrificacao');
  const [activeColor, setActiveColor] = useState<string>(PAINT_COLORS[0].hex);
  const [activePreset, setActivePreset] =
    useState<CameraPreset['id']>('geral');
  const [dockExpanded, setDockExpanded] = useState<boolean>(true);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);

  // Refs synced to imperative Three.js controller so React state changes never rebuild WebGL
  const sceneCtrlRef = useRef<{
    applyFinish: (id: DetailingFinishId) => void;
    applyColor: (hex: string) => void;
    flyToPreset: (preset: CameraPreset) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const initialW = container.clientWidth || 1024;
    const initialH = container.clientHeight || 600;
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      onContextRestored,
    );

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color('#071020');
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(0x071020, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      40,
      initialW / initialH,
      0.1,
      80,
    );
    camera.position.set(...CAMERA_PRESETS[0].position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 8.4;
    controls.minPolarAngle = 0.16;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(...CAMERA_PRESETS[0].target);
    controls.update();

    // --- Studio 3-Point Lighting + Overhead Detailing Arch Softboxes ---
    const hemiLight = new THREE.HemisphereLight(0x9ec5ff, 0x1e2530, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.3);
    keyLight.position.set(4.5, 7.5, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.35);
    rimLight.position.set(-5.5, 3.8, -5.0);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const overheadSoftbox = new THREE.RectAreaLight(0xeef6ff, 4.2, 4.6, 1.4);
      overheadSoftbox.position.set(0, 3.25, 0);
      overheadSoftbox.lookAt(0, 0.5, 0);
      scene.add(overheadSoftbox);
    }

    // --- Studio Floor, Plinth & Detailing LED Arch ---
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const floorTex = createStudioFloorTexture(maxAniso);
    const floorGeo = new THREE.CircleGeometry(24, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.34,
      metalness: 0.18,
      envMapIntensity: 0.85,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -0.08;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Turntable Platform
    const plinthGeo = new THREE.CylinderGeometry(3.05, 3.22, 0.08, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x111a2b,
      roughness: 0.42,
      metalness: 0.55,
      envMapIntensity: 1.0,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.04;
    plinthMesh.receiveShadow = true;
    scene.add(plinthMesh);

    // Recessed Navy/Blue LED Ring around turntable edge
    const ringGeo = new THREE.RingGeometry(3.01, 3.055, 72);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.002;
    scene.add(ringMesh);

    // Overhead Detailing Inspection Arch (TubeGeometry)
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.08, -3.45),
      new THREE.Vector3(0, 2.55, -3.1),
      new THREE.Vector3(0, 3.35, 0),
      new THREE.Vector3(0, 2.55, 3.1),
      new THREE.Vector3(0, -0.08, 3.45),
    ]);
    const archGeo = new THREE.TubeGeometry(archCurve, 48, 0.055, 12, false);
    const archMat = new THREE.MeshStandardMaterial({
      color: 0x262d3a,
      roughness: 0.35,
      metalness: 0.8,
    });
    const archMesh = new THREE.Mesh(archGeo, archMat);
    scene.add(archMesh);

    const archLedCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.2, -2.95),
      new THREE.Vector3(0, 3.27, 0),
      new THREE.Vector3(0, 2.2, 2.95),
    ]);
    const archLedGeo = new THREE.TubeGeometry(archLedCurve, 32, 0.024, 8, false);
    const archLedMat = new THREE.MeshBasicMaterial({ color: 0xe0efff });
    const archLedMesh = new THREE.Mesh(archLedGeo, archLedMat);
    scene.add(archLedMesh);

    // Soft Radial Contact Shadow directly beneath car
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(5.6, 3.4);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.position.y = 0.012;
    scene.add(contactShadow);

    // --- Build Composite 3D Car Rig ---
    const carRig: CarRig = buildDetailCarRig(isSoftwareGl, maxAniso);
    scene.add(carRig.group);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // --- State & On-Demand Render Loop with Software-WebGL Pacing ---
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    let isFlying = false;
    let hasHydroAnimation = true;
    let lastTickMs = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;

        const now = performance.now();
        const delta = Math.min((now - lastTickMs) / 1000, 0.1);
        lastTickMs = now;

        let needsAnotherFrame = false;

        if (isFlying) {
          if (prefersReducedMotion || isSoftwareGl) {
            camera.position.copy(_camGoalPos);
            controls.target.copy(_camGoalTarget);
            isFlying = false;
          } else {
            const lambda = 7.5;
            camera.position.x = THREE.MathUtils.damp(
              camera.position.x,
              _camGoalPos.x,
              lambda,
              delta,
            );
            camera.position.y = THREE.MathUtils.damp(
              camera.position.y,
              _camGoalPos.y,
              lambda,
              delta,
            );
            camera.position.z = THREE.MathUtils.damp(
              camera.position.z,
              _camGoalPos.z,
              lambda,
              delta,
            );
            controls.target.x = THREE.MathUtils.damp(
              controls.target.x,
              _camGoalTarget.x,
              lambda,
              delta,
            );
            controls.target.y = THREE.MathUtils.damp(
              controls.target.y,
              _camGoalTarget.y,
              lambda,
              delta,
            );
            controls.target.z = THREE.MathUtils.damp(
              controls.target.z,
              _camGoalTarget.z,
              lambda,
              delta,
            );

            if (
              camera.position.distanceToSquared(_camGoalPos) < 0.0008 &&
              controls.target.distanceToSquared(_camGoalTarget) < 0.0008
            ) {
              camera.position.copy(_camGoalPos);
              controls.target.copy(_camGoalTarget);
              isFlying = false;
            } else {
              needsAnotherFrame = true;
            }
          }
        }

        if (hasHydroAnimation && carRig.droplets.visible && !prefersReducedMotion && !isSoftwareGl) {
          const t = now * 0.0014;
          for (let i = 0; i < carRig.dropletSeeds.length; i++) {
            const seed = carRig.dropletSeeds[i];
            const shimmer = 1 + Math.sin(t + seed.phase) * 0.08;
            _dropDummy.position.set(seed.x, seed.y, seed.z);
            _dropDummy.scale.set(
              seed.scale * shimmer,
              seed.scale,
              seed.scale * shimmer,
            );
            _dropDummy.updateMatrix();
            carRig.droplets.setMatrixAt(i, _dropDummy.matrix);
          }
          carRig.droplets.instanceMatrix.needsUpdate = true;
          needsAnotherFrame = true;
        }

        const controlsMoved = controls.update();
        if (controlsMoved && !isSoftwareGl) {
          needsAnotherFrame = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsAnotherFrame) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    const onControlsStart = () => {
      isFlying = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    // ResizeObserver for crisp responsive viewport updates
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    // Bind imperative control API
    sceneCtrlRef.current = {
      applyFinish: (id: DetailingFinishId) => {
        const spec =
          DETAILING_FINISHES.find((f) => f.id === id) ?? DETAILING_FINISHES[0];
        carRig.paintMaterial.clearcoat = spec.clearcoat;
        carRig.paintMaterial.clearcoatRoughness = spec.clearcoatRoughness;
        carRig.paintMaterial.roughness = spec.roughness;
        carRig.paintMaterial.metalness = spec.metalness;
        carRig.paintMaterial.envMapIntensity = spec.envMapIntensity;
        carRig.paintMaterial.needsUpdate = true;
        carRig.droplets.visible = spec.showHydroBeads;
        hasHydroAnimation = spec.showHydroBeads;
        requestRender();
      },
      applyColor: (hex: string) => {
        carRig.paintMaterial.color.set(hex);
        requestRender();
      },
      flyToPreset: (preset: CameraPreset) => {
        _camGoalPos.set(...preset.position);
        _camGoalTarget.set(...preset.target);
        isFlying = true;
        requestRender();
      },
    };

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored,
      );

      carRig.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      floorTex.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      archGeo.dispose();
      archMat.dispose();
      archLedGeo.dispose();
      archLedMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneCtrlRef.current = null;
    };
  }, []);

  const handleFinishSelect = (id: DetailingFinishId) => {
    setActiveFinish(id);
    sceneCtrlRef.current?.applyFinish(id);
  };

  const handleColorSelect = (hex: string) => {
    setActiveColor(hex);
    sceneCtrlRef.current?.applyColor(hex);
  };

  const handlePresetSelect = (preset: CameraPreset) => {
    setActivePreset(preset.id);
    sceneCtrlRef.current?.flyToPreset(preset);
  };

  const currentFinishSpec =
    DETAILING_FINISHES.find((f) => f.id === activeFinish) ??
    DETAILING_FINISHES[0];

  return (
    <div className="relative w-full h-[580px] sm:h-[640px] lg:h-[720px] bg-[#071020] overflow-hidden rounded-2xl border border-[#1E2E4A]">
      {/* Dedicated WebGL Mount outside React HUD */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Visualizador 3D interativo de estética automotiva"
      />

      {webglFailed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#071020] text-white p-8 text-center">
          <p className="text-lg font-semibold mb-2">
            Visualizador 3D indisponível neste dispositivo
          </p>
          <p className="text-sm text-slate-300 max-w-md">
            Confira as fotos reais do nosso box de atendimento na galeria abaixo
            ou fale conosco pelo WhatsApp para avaliar seu veículo.
          </p>
        </div>
      )}

      {/* Minimal Top-Left Header Badge (solid/rgba surface, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4">
        <div className="pointer-events-auto bg-[#07142B]/90 border border-white/12 rounded-xl px-4 py-3 max-w-sm">
          <p className="text-xs font-mono text-[#7FB0FF] tracking-wide">
            Estúdio 3D Interativo · Arraste para girar 360°
          </p>
          <h3 className="text-base sm:text-lg font-semibold text-white mt-0.5">
            {currentFinishSpec.label}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
            {currentFinishSpec.shortDesc}
          </p>
        </div>

        <button
          type="button"
          onClick={() => handlePresetSelect(CAMERA_PRESETS[0])}
          className="pointer-events-auto inline-flex items-center gap-1.5 bg-[#07142B]/90 hover:bg-[#0B3D91] text-white border border-white/15 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          title="Centralizar câmera"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Resetar Câmera</span>
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (no side panels, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(940px,calc(100%-1.5rem))] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockExpanded((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 bg-[#0A1935]/95 hover:bg-[#0B3D91] text-slate-100 border border-b-0 border-white/15 rounded-t-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap"
          aria-expanded={dockExpanded}
        >
          {dockExpanded ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ocultar Controles</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mostrar Controles 3D</span>
            </>
          )}
        </button>

        {dockExpanded && (
          <div className="pointer-events-auto w-full bg-[#0A1935]/95 border border-white/15 rounded-xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            {/* Acabamentos */}
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="text-[11px] font-medium text-slate-300">
                Acabamento da Pintura
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {DETAILING_FINISHES.map((finish) => {
                  const selected = finish.id === activeFinish;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => handleFinishSelect(finish.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                        selected
                          ? 'bg-[#0B3D91] text-white border border-[#5D9BFF]/60'
                          : 'bg-[#12264A] text-slate-200 hover:bg-[#1A3563] border border-transparent'
                      }`}
                    >
                      {finish.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cores + Ângulos de Câmera */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-medium text-slate-300">
                  Cor do Veículo
                </span>
                <div className="flex items-center gap-2">
                  {PAINT_COLORS.map((color) => {
                    const selected = color.hex === activeColor;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => handleColorSelect(color.hex)}
                        title={color.label}
                        aria-label={`Cor ${color.label}`}
                        aria-pressed={selected}
                        className={`w-7 h-7 rounded-full border-2 transition-transform ${
                          selected
                            ? 'border-white scale-110'
                            : 'border-white/30 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-medium text-slate-300">
                  Ângulo de Inspeção
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {CAMERA_PRESETS.map((preset) => {
                    const selected = preset.id === activePreset;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handlePresetSelect(preset)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                          selected
                            ? 'bg-white text-[#07142B]'
                            : 'bg-[#12264A] text-slate-200 hover:bg-[#1A3563]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
