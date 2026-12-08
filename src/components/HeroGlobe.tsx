import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { FeatureCollection, GeoJsonProperties, Geometry } from 'geojson';
import { ArrowDown, Compass, Globe2, Ship, Sparkles } from 'lucide-react';
import { loadWorldCountries110m } from '../utils/geoData';

interface HeroGlobeProps {
  onNavigate: (id: string) => void;
}

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _tangent = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _lookMat = new THREE.Matrix4();

function latLonToVec3(
  lat: number,
  lon: number,
  radius: number,
  out = new THREE.Vector3()
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  out.set(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return out;
}

function drawWorldTexture(
  canvas: HTMLCanvasElement,
  world: FeatureCollection<Geometry, GeoJsonProperties> | null
): void {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#071426');
  grad.addColorStop(0.5, '#0D223A');
  grad.addColorStop(1, '#071426');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(214, 168, 79, 0.12)';
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(214, 168, 79, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  if (!world) return;

  const project = (lon: number, lat: number): [number, number] => [
    ((lon + 180) / 360) * width,
    ((90 - lat) / 180) * height,
  ];

  const drawRing = (ring: number[][]) => {
    if (ring.length < 2) return;
    ctx.moveTo(...project(ring[0][0], ring[0][1]));
    for (let i = 1; i < ring.length; i++) {
      ctx.lineTo(...project(ring[i][0], ring[i][1]));
    }
    ctx.closePath();
  };

  ctx.fillStyle = '#183654';
  ctx.strokeStyle = 'rgba(214, 168, 79, 0.45)';
  ctx.lineWidth = 1.25;

  for (const feat of world.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    ctx.beginPath();
    if (geom.type === 'Polygon') {
      for (const ring of geom.coordinates) drawRing(ring);
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        for (const ring of poly) drawRing(ring);
      }
    }
    ctx.fill();
    ctx.stroke();
  }
}

function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(241, 232, 213, 1)');
    grad.addColorStop(0.4, 'rgba(214, 168, 79, 0.65)');
    grad.addColorStop(1, 'rgba(214, 168, 79, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMerchantShipMesh(hullColor: number, sailColor: number): THREE.Group {
  const ship = new THREE.Group();

  const hullMat = new THREE.MeshStandardMaterial({
    color: hullColor,
    roughness: 0.6,
    metalness: 0.25,
  });
  const mastMat = new THREE.MeshStandardMaterial({
    color: 0xd6a84f,
    roughness: 0.35,
    metalness: 0.75,
  });
  const sailMat = new THREE.MeshStandardMaterial({
    color: sailColor,
    roughness: 0.85,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const hullGeo = new THREE.ConeGeometry(0.032, 0.11, 6);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.scale(0.85, 0.55, 1);
  ship.add(new THREE.Mesh(hullGeo, hullMat));

  const deckGeo = new THREE.BoxGeometry(0.025, 0.015, 0.045);
  const deck = new THREE.Mesh(deckGeo, hullMat);
  deck.position.set(0, 0.014, -0.008);
  ship.add(deck);

  const mastGeo = new THREE.CylinderGeometry(0.003, 0.004, 0.085, 6);
  const mast = new THREE.Mesh(mastGeo, mastMat);
  mast.position.set(0, 0.048, 0.004);
  ship.add(mast);

  const sailGeo = new THREE.PlaneGeometry(0.048, 0.052, 4, 4);
  const pos = sailGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const bulge = Math.cos((x / 0.024) * (Math.PI / 2)) * 0.012;
    pos.setZ(i, bulge);
  }
  sailGeo.computeVertexNormals();
  const sail = new THREE.Mesh(sailGeo, sailMat);
  sail.position.set(0, 0.054, 0.008);
  ship.add(sail);

  return ship;
}

export const HeroGlobe: React.FC<HeroGlobeProps> = ({ onNavigate }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeRegionLabel, setActiveRegionLabel] = useState(
    'Maluku → Venesia · Jalur Rempah Maritim'
  );
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let hasWebgl = false;
    let isSoftwareGl = true;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (gl) {
        hasWebgl = true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
          gpu
        );
      }
    } catch {
      hasWebgl = false;
    }

    if (!hasWebgl) {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#071426');
    scene.fog = new THREE.FogExp2('#071426', 0.065);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0.55, 1.35, 5.15);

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

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    // Allow vertical page swipe on touch devices over the hero globe
    renderer.domElement.style.touchAction = 'pan-y';

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight('#8EC5FC', '#071426', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFE4B5', 1.85);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#4D9A96', 1.1);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.55;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.78;

    const globeGroup = new THREE.Group();
    globeGroup.rotation.y = -Math.PI * 0.92;
    globeGroup.rotation.x = 0.22;
    scene.add(globeGroup);

    const GLOBE_RADIUS = 1.85;
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 2048;
    textureCanvas.height = 1024;
    drawWorldTexture(textureCanvas, null);

    const globeTex = new THREE.CanvasTexture(textureCanvas);
    globeTex.colorSpace = THREE.SRGBColorSpace;
    globeTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    globeTex.needsUpdate = true;

    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48);
    const globeMat = new THREE.MeshStandardMaterial({
      map: globeTex,
      roughness: 0.68,
      metalness: 0.14,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // Load bundled coastline TopoJSON asynchronously so initial chunk stays small
    let disposed = false;
    loadWorldCountries110m()
      .then((world) => {
        if (disposed) return;
        drawWorldTexture(textureCanvas, world);
        globeTex.needsUpdate = true;
      })
      .catch(() => {
        // Graticule grid remains visible even if coastline chunk fails
      });

    const armillaryMat = new THREE.MeshStandardMaterial({
      color: '#D6A84F',
      roughness: 0.28,
      metalness: 0.85,
    });
    const outerRingGeo = new THREE.TorusGeometry(GLOBE_RADIUS + 0.18, 0.012, 12, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, armillaryMat);
    outerRing.rotation.x = Math.PI / 2 - 0.18;
    scene.add(outerRing);

    const meridianRingGeo = new THREE.TorusGeometry(GLOBE_RADIUS + 0.23, 0.008, 10, 96);
    const meridianRing = new THREE.Mesh(meridianRingGeo, armillaryMat);
    meridianRing.rotation.y = Math.PI / 6;
    scene.add(meridianRing);

    const routeConfigs: {
      name: string;
      color: number;
      waypoints: [number, number][];
      shipHull: number;
      shipSail: number;
      speed: number;
    }[] = [
      {
        name: 'Spice Route (Maluku → Venice)',
        color: 0xd6a84f,
        waypoints: [
          [-1.5, 127.8],
          [-6.8, 110.4],
          [2.2, 102.2],
          [15.5, 73.8],
          [20.5, 38.8],
          [30.8, 30.6],
          [45.4, 12.3],
        ],
        shipHull: 0x7c4a26,
        shipSail: 0xf8f5ee,
        speed: 0.075,
      },
      {
        name: 'Silk Road (Chang’an → Constantinople)',
        color: 0xb65a4a,
        waypoints: [
          [34.3, 108.9],
          [40.1, 94.7],
          [39.5, 76.0],
          [39.7, 67.0],
          [32.7, 51.7],
          [41.0, 29.0],
        ],
        shipHull: 0xb65a4a,
        shipSail: 0xf1e8d5,
        speed: 0.06,
      },
      {
        name: 'Maritime Silk Road (Guangzhou → Jeddah)',
        color: 0x4d9a96,
        waypoints: [
          [23.1, 113.3],
          [2.2, 102.2],
          [6.9, 79.9],
          [11.3, 75.8],
          [12.8, 45.0],
          [21.5, 39.2],
        ],
        shipHull: 0x264b5c,
        shipSail: 0xf1e8d5,
        speed: 0.085,
      },
    ];

    const animatedShips: {
      curve: THREE.CatmullRomCurve3;
      mesh: THREE.Group;
      speed: number;
      offset: number;
    }[] = [];

    const disposables: { dispose: () => void }[] = [
      globeTex,
      globeGeo,
      globeMat,
      armillaryMat,
      outerRingGeo,
      meridianRingGeo,
    ];

    routeConfigs.forEach((cfg, idx) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < cfg.waypoints.length; i++) {
        const [lat, lon] = cfg.waypoints[i];
        pts.push(latLonToVec3(lat, lon, GLOBE_RADIUS + 0.03));
        if (i < cfg.waypoints.length - 1) {
          const [nLat, nLon] = cfg.waypoints[i + 1];
          const midA = latLonToVec3(lat, lon, GLOBE_RADIUS);
          const midB = latLonToVec3(nLat, nLon, GLOBE_RADIUS);
          const mid = midA
            .add(midB)
            .multiplyScalar(0.5)
            .normalize()
            .multiplyScalar(GLOBE_RADIUS + 0.14);
          pts.push(mid);
        }
      }

      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, 96, 0.011, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.85,
      });
      globeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
      disposables.push(tubeGeo, tubeMat);

      cfg.waypoints.forEach(([lat, lon]) => {
        const nodeGeo = new THREE.SphereGeometry(0.025, 10, 10);
        const nodeMat = new THREE.MeshBasicMaterial({ color: cfg.color });
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        latLonToVec3(lat, lon, GLOBE_RADIUS + 0.025, node.position);
        globeGroup.add(node);
        disposables.push(nodeGeo, nodeMat);
      });

      for (let s = 0; s < 2; s++) {
        const ship = createMerchantShipMesh(cfg.shipHull, cfg.shipSail);
        ship.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            disposables.push(child.geometry, child.material as THREE.Material);
          }
        });
        globeGroup.add(ship);
        animatedShips.push({
          curve,
          mesh: ship,
          speed: cfg.speed,
          offset: idx * 0.27 + s * 0.5,
        });
      }
    });

    const particleCount = 240;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.cos(phi);
      pPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.09,
      map: particleTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleTex, particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let userDragging = false;

    const onControlsStart = () => {
      userDragging = true;
    };
    const onControlsEnd = () => {
      userDragging = false;
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const regionNames = [
      'Maluku → Venesia · Jalur Rempah Maritim',
      'Chang’an → Konstantinopel · Jalur Sutra Darat',
      'Guangzhou → Jeddah · Jalur Sutra Maritim',
    ];
    let lastRegionIndex = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!userDragging) {
        globeGroup.rotation.y += delta * 0.055;
      }
      particles.rotation.y -= delta * 0.015;

      for (const item of animatedShips) {
        const t = (elapsed * item.speed + item.offset) % 1;
        item.curve.getPointAt(t, _vecA);
        item.curve.getTangentAt(t, _tangent);
        item.mesh.position.copy(_vecA);

        _vecB.copy(_vecA).normalize();
        _lookTarget.copy(_vecA).add(_tangent);
        _lookMat.lookAt(_vecA, _lookTarget, _vecB);
        item.mesh.quaternion.setFromRotationMatrix(_lookMat);
      }

      const idx = Math.floor(elapsed / 5) % regionNames.length;
      if (idx !== lastRegionIndex) {
        lastRegionIndex = idx;
        setActiveRegionLabel(regionNames[idx]);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      for (const d of disposables) d.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-16 bg-[#071426] overflow-hidden flex items-center"
    >
      {/* 3D Globe Viewport (or graceful SVG orbital fallback if WebGL unavailable) */}
      <div className="absolute inset-0 lg:left-[32%] pointer-events-auto">
        {webglUnavailable ? (
          <div className="w-full h-full flex items-center justify-center p-8 opacity-75">
            <svg viewBox="0 0 400 400" className="w-full max-w-[520px] h-auto">
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="#102A43"
                stroke="#D6A84F"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <ellipse
                cx="200"
                cy="200"
                rx="150"
                ry="55"
                fill="none"
                stroke="#D6A84F"
                strokeOpacity="0.25"
              />
              <ellipse
                cx="200"
                cy="200"
                rx="75"
                ry="150"
                fill="none"
                stroke="#4D9A96"
                strokeOpacity="0.25"
              />
              <path
                d="M90 250 Q200 130 315 160"
                fill="none"
                stroke="#D6A84F"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <path
                d="M110 155 Q210 110 310 140"
                fill="none"
                stroke="#B65A4A"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <path
                d="M100 220 Q205 265 305 185"
                fill="none"
                stroke="#4D9A96"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            </svg>
          </div>
        ) : (
          <div
            ref={mountRef}
            className="w-full h-full"
            aria-label="Bola dunia 3D interaktif yang menampilkan jalur perdagangan bersejarah dunia"
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/85 lg:via-[#071426]/45 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#071426] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 md:px-8 py-14 md:py-24 pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-6">
            <span>Ilmu Pengetahuan Sosial (IPS) Kelas 9</span>
            <span aria-hidden="true">·</span>
            <span>Museum Digital & Atlas Interaktif</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.05] tracking-tight text-[#F8F5EE] mb-6">
            DUNIA PERDAGANGAN
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-[#F1E8D5] mb-5">
            Dari Kepulauan Rempah Menuju Ekonomi Global.
          </p>

          <p className="text-base sm:text-lg text-[#F1E8D5]/80 leading-relaxed max-w-xl mb-10">
            Telusuri bagaimana cengkeh harum dari Maluku, kafilah sutra di Asia Tengah,
            tenaga uap industri, dan perdagangan digital modern menghubungkan berbagai
            benua, membentuk peradaban, serta mengubah kehidupan sehari-hari.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <button
              type="button"
              onClick={() => onNavigate('spice-route')}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#071426] bg-[#D6A84F] hover:bg-[#E2BA6A] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5EE]"
            >
              <Ship className="w-4 h-4" aria-hidden="true" />
              <span>Jelajahi Jalur Rempah</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('silk-road')}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-[#F8F5EE] bg-[#102A43] hover:bg-[#193D5E] border border-[#D6A84F]/40 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
            >
              <Compass className="w-4 h-4 text-[#D6A84F]" aria-hidden="true" />
              <span>Telusuri Jalur Sutra</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('international-trade')}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-[#F1E8D5] bg-[#071426]/90 hover:bg-[#102A43] border border-[#4D9A96]/60 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D9A96]"
            >
              <Globe2 className="w-4 h-4 text-[#4D9A96]" aria-hidden="true" />
              <span>Pahami Perdagangan Global</span>
            </button>
          </div>

          <div className="pt-6 border-t border-[#F1E8D5]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F1E8D5]/70">
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-[#D6A84F] inline-block" aria-hidden="true" />
                Jalur Rempah
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-[#B65A4A] inline-block" aria-hidden="true" />
                Jalur Sutra Darat
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-[#4D9A96] inline-block" aria-hidden="true" />
                Jalur Sutra Maritim
              </span>
            </div>

            <div className="flex items-center gap-2 text-[#D6A84F]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Geser bola dunia untuk memutar · {activeRegionLabel}</span>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('spice-route')}
        aria-label="Gulir ke Atlas Interaktif Jalur Rempah"
        className="hidden md:flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 px-4 py-2 text-xs tracking-widest uppercase text-[#F1E8D5]/75 hover:text-[#D6A84F] bg-[#071426]/90 border border-[#D6A84F]/25 rounded transition-colors cursor-pointer"
      >
        <span>Buka Atlas</span>
        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </section>
  );
};
