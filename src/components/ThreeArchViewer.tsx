import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { createArchitecturalTextures } from '../three/proceduralTextures';
import { buildQueenslandResidence } from '../three/buildQueenslandResidence';
import { BRAND_ASSETS } from '../data/siteData';

type StudyMode = 'materials' | 'clay' | 'exploded';
type DaylightPreset = 'morning' | 'midday' | 'dusk';
type CameraPreset = 'exterior' | 'poolside' | 'aerial';

interface CameraSpec {
  pos: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPreset, CameraSpec> = {
  exterior: { pos: [14.5, 7.6, 15.8], target: [0.2, 2.7, -0.2] },
  poolside: { pos: [-9.8, 3.6, 12.6], target: [-0.4, 2.3, -0.8] },
  aerial: { pos: [13.5, 16.5, 13.5], target: [0.0, 1.8, -0.5] },
};

interface DaylightConfig {
  sunPos: [number, number, number];
  sunColor: number;
  sunIntensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  bgColor: number;
  exposure: number;
  interiorGlow: number;
}

const DAYLIGHT_CONFIGS: Record<DaylightPreset, DaylightConfig> = {
  morning: {
    sunPos: [18, 13, 12],
    sunColor: 0xffe4be,
    sunIntensity: 2.35,
    hemiSky: 0xcfe2f5,
    hemiGround: 0x877b6a,
    hemiIntensity: 0.72,
    bgColor: 0xdce4ea,
    exposure: 1.06,
    interiorGlow: 0.15,
  },
  midday: {
    sunPos: [8, 22, 11],
    sunColor: 0xfff8eb,
    sunIntensity: 2.7,
    hemiSky: 0xdbe9f6,
    hemiGround: 0x8c8273,
    hemiIntensity: 0.85,
    bgColor: 0xe6e8e5,
    exposure: 1.08,
    interiorGlow: 0.05,
  },
  dusk: {
    sunPos: [-17, 6.2, -10],
    sunColor: 0xffa666,
    sunIntensity: 1.35,
    hemiSky: 0x45536b,
    hemiGround: 0x26211d,
    hemiIntensity: 0.52,
    bgColor: 0x1d222b,
    exposure: 1.12,
    interiorGlow: 1.0,
  },
};

// Module-scope reusable scratch objects (zero per-frame GC allocation)
const _targetCamPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _targetSunPos = new THREE.Vector3();
const _targetBg = new THREE.Color();
const _targetSunColor = new THREE.Color();
const _targetHemiSky = new THREE.Color();
const _targetHemiGround = new THREE.Color();

export const ThreeArchViewer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [studyMode, setStudyMode] = useState<StudyMode>('materials');
  const [daylight, setDaylight] = useState<DaylightPreset>('dusk');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('exterior');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Mutable state bridge so React UI never tears down WebGL
  const controlBridgeRef = useRef<{
    studyMode: StudyMode;
    daylight: DaylightPreset;
    cameraGoal: CameraSpec | null;
    applyClay: ((enabled: boolean) => void) | null;
    requestRender: (() => void) | null;
  }>({
    studyMode: 'materials',
    daylight: 'dusk',
    cameraGoal: null,
    applyClay: null,
    requestRender: null,
  });

  // Keyboard shortcut 'H' to toggle HUD visibility
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key.toLowerCase() === 'h') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Push UI state updates into Three.js without remounting renderer
  useEffect(() => {
    controlBridgeRef.current.studyMode = studyMode;
    controlBridgeRef.current.applyClay?.(studyMode === 'clay');
    controlBridgeRef.current.requestRender?.();
  }, [studyMode]);

  useEffect(() => {
    controlBridgeRef.current.daylight = daylight;
    controlBridgeRef.current.requestRender?.();
  }, [daylight]);

  const selectCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    controlBridgeRef.current.cameraGoal = CAMERA_PRESETS[preset];
    controlBridgeRef.current.requestRender?.();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect Software WebGL from GPU renderer string (never user agent)
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = DAYLIGHT_CONFIGS.dusk.exposure;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    // Scene & Studio Environment Map (PMREMGenerator + RoomEnvironment)
    const scene = new THREE.Scene();
    const initialLight = DAYLIGHT_CONFIGS.dusk;
    scene.background = new THREE.Color(initialLight.bgColor);
    scene.fog = new THREE.FogExp2(initialLight.bgColor, 0.0145);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.25, 160);
    camera.position.set(...CAMERA_PRESETS.exterior.pos);

    // OrbitControls with damped motion on GPU
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.exterior.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 8.5;
    controls.maxDistance = 32;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minPolarAngle = 0.18;
    controls.enablePan = false;
    controls.update();

    // Extended natural site ground plane fading seamlessly into horizon fog
    const groundGeo = new THREE.CircleGeometry(72, 48);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x383a36,
      roughness: 0.96,
      metalness: 0.0,
    });
    const terrain = new THREE.Mesh(groundGeo, groundMat);
    terrain.rotation.x = -Math.PI / 2;
    terrain.position.y = -0.01;
    terrain.receiveShadow = true;
    scene.add(terrain);

    // Subtle architectural site grid engraved on terrain
    const siteGrid = new THREE.GridHelper(34, 34, 0x9c8056, 0x5c574f);
    siteGrid.position.y = 0.002;
    (siteGrid.material as THREE.Material).transparent = true;
    (siteGrid.material as THREE.Material).opacity = 0.16;
    scene.add(siteGrid);

    // Studio 3-point + Hemisphere lighting rig (warm key vs cool hemisphere fill)
    const hemiLight = new THREE.HemisphereLight(
      initialLight.hemiSky,
      initialLight.hemiGround,
      initialLight.hemiIntensity,
    );
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(initialLight.sunColor, initialLight.sunIntensity);
    sunLight.position.set(...initialLight.sunPos);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 52;
    const d = 16;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.025;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xa7c4e0, 0.45);
    rimLight.position.set(-14, 10, -14);
    scene.add(rimLight);

    // Build Procedural Textures & Composite Queensland Residence
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const textures = createArchitecturalTextures(maxAnisotropy);
    const residence = buildQueenslandResidence(textures, isSoftwareGl);
    residence.setInteriorGlow(initialLight.interiorGlow);
    scene.add(residence.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track damped state
    let currentExplode = 0;
    let currentGlow = initialLight.interiorGlow;
    let lastTimestamp = performance.now();
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min((now - lastTimestamp) / 1000, 0.08);
        lastTimestamp = now;

        let needsMoreFrames = false;
        const bridge = controlBridgeRef.current;

        // 1. Damped Exploded Structural Levels
        const targetExplode = bridge.studyMode === 'exploded' ? 1 : 0;
        if (Math.abs(currentExplode - targetExplode) > 0.002) {
          currentExplode = isSoftwareGl
            ? targetExplode
            : THREE.MathUtils.damp(currentExplode, targetExplode, 6.5, dt);
          residence.upperGroup.position.y = currentExplode * 2.15;
          residence.roofGroup.position.y = currentExplode * 4.25;
          needsMoreFrames = true;
        }

        // 2. Damped Daylight Atmosphere & Sun Arc
        const targetLight = DAYLIGHT_CONFIGS[bridge.daylight];
        _targetSunPos.set(...targetLight.sunPos);
        _targetBg.setHex(targetLight.bgColor);
        _targetSunColor.setHex(targetLight.sunColor);
        _targetHemiSky.setHex(targetLight.hemiSky);
        _targetHemiGround.setHex(targetLight.hemiGround);

        const dampFactor = isSoftwareGl ? 1 : 1 - Math.exp(-5.5 * dt);
        if (sunLight.position.distanceToSquared(_targetSunPos) > 0.01) {
          sunLight.position.lerp(_targetSunPos, dampFactor);
          needsMoreFrames = true;
        }
        if (Math.abs(sunLight.intensity - targetLight.sunIntensity) > 0.01) {
          sunLight.intensity = THREE.MathUtils.lerp(
            sunLight.intensity,
            targetLight.sunIntensity,
            dampFactor,
          );
          needsMoreFrames = true;
        }
        if (Math.abs(currentGlow - targetLight.interiorGlow) > 0.01) {
          currentGlow = THREE.MathUtils.lerp(currentGlow, targetLight.interiorGlow, dampFactor);
          residence.setInteriorGlow(currentGlow);
          needsMoreFrames = true;
        }

        const bg = scene.background as THREE.Color;
        if (
          Math.abs(bg.r - _targetBg.r) +
            Math.abs(bg.g - _targetBg.g) +
            Math.abs(bg.b - _targetBg.b) >
          0.005
        ) {
          bg.lerp(_targetBg, dampFactor);
          if (scene.fog instanceof THREE.FogExp2) {
            scene.fog.color.copy(bg);
          }
          sunLight.color.lerp(_targetSunColor, dampFactor);
          hemiLight.color.lerp(_targetHemiSky, dampFactor);
          hemiLight.groundColor.lerp(_targetHemiGround, dampFactor);
          hemiLight.intensity = THREE.MathUtils.lerp(
            hemiLight.intensity,
            targetLight.hemiIntensity,
            dampFactor,
          );
          renderer.toneMappingExposure = THREE.MathUtils.lerp(
            renderer.toneMappingExposure,
            targetLight.exposure,
            dampFactor,
          );
          needsMoreFrames = true;
        }

        // 3. Damped Camera Preset Transitions (cancelled immediately on manual drag)
        if (bridge.cameraGoal) {
          _targetCamPos.set(...bridge.cameraGoal.pos);
          _targetLook.set(...bridge.cameraGoal.target);
          const camDamp = isSoftwareGl ? 1 : 1 - Math.exp(-6.0 * dt);
          camera.position.lerp(_targetCamPos, camDamp);
          controls.target.lerp(_targetLook, camDamp);

          if (
            camera.position.distanceToSquared(_targetCamPos) < 0.008 &&
            controls.target.distanceToSquared(_targetLook) < 0.008
          ) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetLook);
            bridge.cameraGoal = null;
          } else {
            needsMoreFrames = true;
          }
        }

        const controlsUpdated = controls.update();
        if (controlsUpdated && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    // Cancel camera preset transitions the instant user interacts manually
    const onControlsStart = () => {
      controlBridgeRef.current.cameraGoal = null;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    // WebGL context loss/restore listeners
    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Expose mutable hooks to React controls
    controlBridgeRef.current.applyClay = residence.setClayMode;
    controlBridgeRef.current.requestRender = requestRender;

    // ResizeObserver for crisp responsive framing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 280);
      const h = Math.max(entry.contentRect.height, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      residence.dispose();
      textures.dispose();
      groundGeo.dispose();
      groundMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      controlBridgeRef.current.applyClay = null;
      controlBridgeRef.current.requestRender = null;
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1E1D1B]">
        <img
          src={BRAND_ASSETS.visualisationPhotoreal}
          alt="Photorealistic architectural 3D residence visualisation"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-4 left-4 bg-[#141413]/90 px-4 py-2 text-xs text-[#EAE5DC]">
          Interactive 3D viewer requires WebGL support — showing high-resolution render preview.
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[500px] sm:h-[580px] lg:h-[640px] w-full overflow-hidden border border-[#F6F4EF]/15 bg-[#1D222B]">
      {/* Isolated WebGL Mount Container */}
      <div
        ref={mountRef}
        role="application"
        aria-label="Interactive 3D Queensland residence architectural model — drag to orbit, scroll to zoom"
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top-Left Specification Label (Unobtrusive) */}
      <div className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 bg-[#141413]/88 border border-[#F6F4EF]/14 px-3.5 py-2 text-[#F6F4EF]">
        <p className="font-display text-[11px] font-bold tracking-[0.18em] uppercase">
          Interactive 3D Residence Study
        </p>
        <p className="mt-0.5 font-body text-[11px] text-[#A9A297]">
          Drag to orbit · Scroll to zoom
        </p>
      </div>

      {/* Collapsible Unified Bottom Control Dock (Solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-[calc(100%-24px)] max-w-[820px]">
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          aria-expanded={!dockCollapsed}
          className="inline-flex items-center gap-1.5 bg-[#141413]/95 border border-b-0 border-[#F6F4EF]/18 px-3.5 py-1.5 font-body text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EAE5DC] transition-colors hover:text-[#DFC49B]"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-[#141413]/94 border border-[#F6F4EF]/18 px-3 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Study Mode */}
            <div className="flex items-center gap-1" role="group" aria-label="3D model presentation mode">
              {(
                [
                  { id: 'materials', label: 'Materials' },
                  { id: 'clay', label: 'Clay Study' },
                  { id: 'exploded', label: 'Exploded' },
                ] as { id: StudyMode; label: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setStudyMode(mode.id)}
                  className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 font-body text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    studyMode === mode.id
                      ? 'bg-[#F6F4EF] text-[#141413]'
                      : 'text-[#A9A297] hover:text-[#F6F4EF]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <span aria-hidden="true" className="hidden md:block h-4 w-px bg-[#F6F4EF]/15" />

            {/* Daylight Presets */}
            <div className="flex items-center gap-1" role="group" aria-label="Brisbane daylight lighting preset">
              {(
                [
                  { id: 'morning', label: 'Morning' },
                  { id: 'midday', label: 'Midday' },
                  { id: 'dusk', label: 'Dusk' },
                ] as { id: DaylightPreset; label: string }[]
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setDaylight(preset.id)}
                  className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 font-body text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    daylight === preset.id
                      ? 'bg-[#9C8056] text-[#F6F4EF]'
                      : 'text-[#A9A297] hover:text-[#F6F4EF]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <span aria-hidden="true" className="hidden md:block h-4 w-px bg-[#F6F4EF]/15" />

            {/* Camera Angles + Reset */}
            <div className="flex items-center gap-1" role="group" aria-label="Camera vantage point">
              {(
                [
                  { id: 'exterior', label: 'Exterior' },
                  { id: 'poolside', label: 'Poolside' },
                  { id: 'aerial', label: 'Aerial' },
                ] as { id: CameraPreset; label: string }[]
              ).map((cam) => (
                <button
                  key={cam.id}
                  type="button"
                  onClick={() => selectCameraPreset(cam.id)}
                  className={`whitespace-nowrap px-2.5 py-1.5 font-body text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    cameraPreset === cam.id
                      ? 'text-[#DFC49B] underline underline-offset-4'
                      : 'text-[#A9A297] hover:text-[#F6F4EF]'
                  }`}
                >
                  {cam.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setStudyMode('materials');
                  setDaylight('dusk');
                  selectCameraPreset('exterior');
                }}
                aria-label="Reset 3D view"
                title="Reset view"
                className="ml-1 inline-flex h-7 w-7 items-center justify-center border border-[#F6F4EF]/18 text-[#A9A297] transition-colors hover:border-[#F6F4EF]/40 hover:text-[#F6F4EF]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
