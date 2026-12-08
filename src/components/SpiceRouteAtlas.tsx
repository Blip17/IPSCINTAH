import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Anchor,
  ChevronDown,
  ChevronUp,
  Compass,
  Layers,
  Minus,
  MousePointerClick,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Ship,
} from 'lucide-react';
import {
  MUSEUM_ASSETS,
  SPICE_ROUTE_SEGMENTS,
  SPICE_ROUTE_STOPS,
  SpiceRouteStop,
} from '../data/tradeData';
import {
  buildGraticuleGeoJson,
  interpolatePath,
  loadWorldCountries110m,
} from '../utils/geoData';
import { SpiceStopIllustration } from './CustomIllustrations';
import { MuseumImage } from './MuseumImage';

type LayerKey =
  | 'routes'
  | 'production'
  | 'ports'
  | 'geography'
  | 'connections';

const LAYER_OPTIONS: { key: LayerKey; label: string }[] = [
  { key: 'routes', label: 'Jalur dagang' },
  { key: 'production', label: 'Wilayah penghasil rempah' },
  { key: 'ports', label: 'Pelabuhan utama' },
  { key: 'geography', label: 'Geografi maritim' },
  { key: 'connections', label: 'Koneksi niaga historis' },
];

export const SpiceRouteAtlas: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<{
    routes: L.LayerGroup;
    production: L.LayerGroup;
    ports: L.LayerGroup;
    geography: L.LayerGroup;
    connections: L.LayerGroup;
    highlight: L.LayerGroup;
    ships: L.LayerGroup;
  } | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  const [selectedStop, setSelectedStop] = useState<SpiceRouteStop>(SPICE_ROUTE_STOPS[0]);
  const [previousStopId, setPreviousStopId] = useState<string | null>(null);
  const [expandedDetail, setExpandedDetail] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState(false);
  const [activeLayers, setActiveLayers] = useState<Record<LayerKey, boolean>>({
    routes: true,
    production: true,
    ports: true,
    geography: true,
    connections: true,
  });

  const mainVoyagePoints = useMemo(() => {
    const orderedSegs = [
      SPICE_ROUTE_SEGMENTS[0],
      SPICE_ROUTE_SEGMENTS[1],
      SPICE_ROUTE_SEGMENTS[2],
      SPICE_ROUTE_SEGMENTS[4],
      SPICE_ROUTE_SEGMENTS[5],
      SPICE_ROUTE_SEGMENTS[7],
    ];
    return orderedSegs.flatMap((seg) => interpolatePath(seg.waypoints, 16));
  }, []);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    let cancelled = false;
    const map = L.map(container, {
      center: [16, 72],
      zoom: 3,
      minZoom: 2,
      maxZoom: 7,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
      worldCopyJump: false,
    });
    mapRef.current = map;

    const baseGroup = L.layerGroup().addTo(map);

    L.geoJSON(buildGraticuleGeoJson(15), {
      style: (feat) => ({
        color: feat?.properties?.kind === 'equator' ? '#D6A84F' : '#4D9A96',
        weight: feat?.properties?.kind === 'equator' ? 0.9 : 0.45,
        opacity: feat?.properties?.kind === 'equator' ? 0.35 : 0.18,
        dashArray: feat?.properties?.kind === 'equator' ? undefined : '3 5',
      }),
      interactive: false,
    }).addTo(baseGroup);

    loadWorldCountries110m()
      .then((world) => {
        if (cancelled || !mapRef.current) return;
        const landLayer = L.geoJSON(world, {
          style: {
            fillColor: '#16324F',
            fillOpacity: 0.95,
            color: '#D6A84F',
            weight: 0.7,
            opacity: 0.4,
          },
          interactive: false,
        }).addTo(baseGroup);
        landLayer.bringToBack();
      })
      .catch(() => {
        // Graticule + route overlays remain usable if GeoJSON fails
      });

    const groups = {
      geography: L.layerGroup().addTo(map),
      connections: L.layerGroup().addTo(map),
      production: L.layerGroup().addTo(map),
      routes: L.layerGroup().addTo(map),
      ports: L.layerGroup().addTo(map),
      highlight: L.layerGroup().addTo(map),
      ships: L.layerGroup().addTo(map),
    };
    layersRef.current = groups;

    const geoLabels: { coords: [number, number]; text: string }[] = [
      { coords: [-10, 78], text: 'SAMUDRA HINDIA · KORIDOR MUSON' },
      { coords: [12, 114], text: 'LAUT TIONGKOK SELATAN' },
      { coords: [14, 62], text: 'LAUT ARAB' },
      { coords: [35, 18], text: 'LAUT MEDITERANIA' },
      { coords: [-4, 120], text: 'KEPULAUAN NUSANTARA' },
    ];
    geoLabels.forEach((lbl) => {
      L.marker(lbl.coords, {
        interactive: false,
        icon: L.divIcon({
          className: '',
          html: `<div style="color:rgba(241,232,213,0.45);font-size:10px;letter-spacing:0.18em;font-weight:500;white-space:nowrap;pointer-events:none;text-shadow:0 1px 3px #071426;">${lbl.text}</div>`,
          iconSize: [200, 16],
          iconAnchor: [100, 8],
        }),
      }).addTo(groups.geography);
    });

    L.polyline(
      [
        [8, 92],
        [11, 79],
        [15, 62],
      ],
      { color: '#4D9A96', weight: 1.5, dashArray: '4 8', opacity: 0.55, interactive: false }
    ).addTo(groups.geography);

    const secondaryConnections: [number, number][][] = [
      [
        [2.2, 102.2],
        [14.0, 112.0],
        [23.1, 113.3],
      ],
      [
        [15.5, 73.8],
        [4.0, 52.0],
        [-4.0, 39.7],
      ],
      [
        [26.5, 55.2],
        [33.3, 44.4],
        [36.2, 36.2],
      ],
    ];
    secondaryConnections.forEach((line) => {
      L.polyline(interpolatePath(line, 10), {
        color: '#F1E8D5',
        weight: 1.2,
        dashArray: '3 6',
        opacity: 0.35,
        interactive: false,
      }).addTo(groups.connections);
    });

    const prodZones: { coords: [number, number]; radius: number; label: string }[] = [
      { coords: [-1.8, 128.0], radius: 380000, label: 'Asal Rempah Maluku (Cengkeh & Pala)' },
      { coords: [-3.8, 105.8], radius: 260000, label: 'Sabuk Lada Sumatra' },
      { coords: [10.8, 76.2], radius: 220000, label: 'Pesisir Lada Malabar' },
    ];
    prodZones.forEach((zone) => {
      L.circle(zone.coords, {
        radius: zone.radius,
        color: '#B65A4A',
        weight: 1.5,
        dashArray: '4 4',
        fillColor: '#B65A4A',
        fillOpacity: 0.22,
      })
        .bindTooltip(zone.label, { className: 'museum-tooltip', direction: 'top' })
        .addTo(groups.production);
    });

    SPICE_ROUTE_SEGMENTS.forEach((seg) => {
      const pts = interpolatePath(seg.waypoints, 14);
      L.polyline(pts, {
        color: '#D6A84F',
        weight: 2.5,
        opacity: 0.72,
        dashArray: '6 5',
      }).addTo(groups.routes);
    });

    SPICE_ROUTE_STOPS.forEach((stop) => {
      L.circleMarker(stop.coords, {
        radius: 13,
        color: '#D6A84F',
        weight: 1,
        opacity: 0.35,
        fillColor: '#D6A84F',
        fillOpacity: 0.08,
        interactive: false,
      }).addTo(groups.ports);

      const marker = L.marker(stop.coords, {
        icon: L.divIcon({
          className: '',
          html: `<button type="button" aria-label="${stop.order}. ${stop.name}" style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:#071426;border:2px solid #D6A84F;color:#F8F5EE;font-weight:700;font-size:11px;box-shadow:0 4px 12px rgba(0,0,0,0.5);cursor:pointer;">${stop.order}</button>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        }),
      })
        .bindTooltip(`<strong>${stop.order}. ${stop.name}</strong><br/>${stop.region}`, {
          className: 'museum-tooltip',
          direction: 'top',
          offset: [0, -14],
        })
        .addTo(groups.ports);

      marker.on('click', () => {
        setIsPlaying(false);
        setSelectedStop((prev) => {
          if (prev.id !== stop.id) setPreviousStopId(prev.id);
          return stop;
        });
        setExpandedDetail(false);
      });

      markersRef.current.set(stop.id, marker);
    });

    const makeShipIcon = (label: string) =>
      L.divIcon({
        className: '',
        html: `<div title="${label}" style="width:24px;height:24px;display:flex;align-items:center;justify-content:center;background:#D6A84F;color:#071426;border-radius:9999px;border:1.5px solid #F8F5EE;box-shadow:0 0 12px rgba(214,168,79,0.7);">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>
        </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

    const shipA = L.marker(mainVoyagePoints[0], {
      icon: makeShipIcon('Kapal Dagang Rempah'),
      interactive: false,
    }).addTo(groups.ships);
    const shipB = L.marker(mainVoyagePoints[Math.floor(mainVoyagePoints.length / 2)], {
      icon: makeShipIcon('Kapal Pelayaran Samudra Hindia'),
      interactive: false,
    }).addTo(groups.ships);

    let animFrame = 0;
    const startTime = performance.now();
    const animateShips = (now: number) => {
      if (cancelled) return;
      const elapsed = (now - startTime) / 1000;
      const progressA = (elapsed * 0.045) % 1;
      const progressB = (progressA + 0.5) % 1;
      const idxA = Math.min(
        mainVoyagePoints.length - 1,
        Math.floor(progressA * mainVoyagePoints.length)
      );
      const idxB = Math.min(
        mainVoyagePoints.length - 1,
        Math.floor(progressB * mainVoyagePoints.length)
      );
      shipA.setLatLng(mainVoyagePoints[idxA]);
      shipB.setLatLng(mainVoyagePoints[idxB]);
      animFrame = requestAnimationFrame(animateShips);
    };
    animFrame = requestAnimationFrame(animateShips);

    const resizeObserver = new ResizeObserver(() => {
      if (!cancelled) map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      cancelled = true;
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
      markersRef.current.clear();
    };
  }, [mainVoyagePoints]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (wheelZoomEnabled) map.scrollWheelZoom.enable();
    else map.scrollWheelZoom.disable();
  }, [wheelZoomEnabled]);

  useEffect(() => {
    const map = mapRef.current;
    const groups = layersRef.current;
    if (!map || !groups) return;

    (Object.keys(activeLayers) as LayerKey[]).forEach((key) => {
      const group = groups[key];
      if (activeLayers[key]) {
        if (!map.hasLayer(group)) map.addLayer(group);
      } else {
        if (map.hasLayer(group)) map.removeLayer(group);
      }
    });
  }, [activeLayers]);

  useEffect(() => {
    const groups = layersRef.current;
    const map = mapRef.current;
    if (!groups || !map) return;

    SPICE_ROUTE_STOPS.forEach((stop) => {
      const marker = markersRef.current.get(stop.id);
      if (!marker) return;
      const isSelected = stop.id === selectedStop.id;
      marker.setIcon(
        L.divIcon({
          className: '',
          html: `<button type="button" aria-label="${stop.order}. ${stop.name}" style="display:flex;align-items:center;justify-content:center;width:${
            isSelected ? 34 : 28
          }px;height:${
            isSelected ? 34 : 28
          }px;border-radius:9999px;background:${
            isSelected ? '#D6A84F' : '#071426'
          };border:2px solid ${
            isSelected ? '#F8F5EE' : '#D6A84F'
          };color:${
            isSelected ? '#071426' : '#F8F5EE'
          };font-weight:700;font-size:12px;box-shadow:0 0 ${
            isSelected ? '18px rgba(214,168,79,0.85)' : '10px rgba(0,0,0,0.45)'
          };cursor:pointer;transition:all 180ms ease;">${stop.order}</button>`,
          iconSize: [isSelected ? 34 : 28, isSelected ? 34 : 28],
          iconAnchor: [isSelected ? 17 : 14, isSelected ? 17 : 14],
        })
      );
    });

    groups.highlight.clearLayers();
    const fromId =
      previousStopId ??
      (selectedStop.order > 1 ? SPICE_ROUTE_STOPS[selectedStop.order - 2].id : null);

    if (fromId && fromId !== selectedStop.id) {
      const fromStop = SPICE_ROUTE_STOPS.find((s) => s.id === fromId);
      if (!fromStop) return;

      const directSeg = SPICE_ROUTE_SEGMENTS.find(
        (s) =>
          (s.from === fromId && s.to === selectedStop.id) ||
          (s.to === fromId && s.from === selectedStop.id)
      );
      const pts = directSeg
        ? interpolatePath(directSeg.waypoints, 18)
        : interpolatePath([fromStop.coords, selectedStop.coords], 18);

      const animatedLine = L.polyline([], {
        color: '#F8F5EE',
        weight: 4,
        opacity: 0.95,
      }).addTo(groups.highlight);

      let step = 1;
      const timer = window.setInterval(() => {
        if (step <= pts.length) {
          animatedLine.setLatLngs(pts.slice(0, step));
          step += 2;
        } else {
          animatedLine.setLatLngs(pts);
          window.clearInterval(timer);
        }
      }, 28);

      return () => window.clearInterval(timer);
    }
  }, [selectedStop, previousStopId]);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setSelectedStop((current) => {
        const idx = SPICE_ROUTE_STOPS.findIndex((s) => s.id === current.id);
        if (idx >= SPICE_ROUTE_STOPS.length - 1) {
          setIsPlaying(false);
          return current;
        }
        const next = SPICE_ROUTE_STOPS[idx + 1];
        setPreviousStopId(current.id);
        mapRef.current?.panTo(next.coords, { animate: true, duration: 0.9 });
        return next;
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePlayJourney = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setPreviousStopId(null);
    setSelectedStop(SPICE_ROUTE_STOPS[0]);
    mapRef.current?.setView([10, 82], 3, { animate: true });
    setIsPlaying(true);
  };

  const handleResetMap = () => {
    setIsPlaying(false);
    setPreviousStopId(null);
    setSelectedStop(SPICE_ROUTE_STOPS[0]);
    mapRef.current?.setView([16, 72], 3, { animate: true });
  };

  const toggleLayer = (key: LayerKey) => {
    setActiveLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="spice-route"
      className="py-16 md:py-28 bg-[#071426] border-t border-[#D6A84F]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
              01 · Atlas Perdagangan Maritim
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F5EE] leading-tight">
              Peta Interaktif Jalur Rempah
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#F1E8D5]/75 max-w-xl leading-relaxed">
            Klik pelabuhan bernomor dari Maluku hingga Venesia, aktifkan atau matikan
            lapisan peta sejarah, atau jalankan pelayaran terpandu untuk menelusuri
            bagaimana rempah harum Nusantara melintasi Samudra Hindia dan Mediterania.
          </p>
        </div>

        {/* Bilah Kontrol Atlas */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#D6A84F]/20">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayJourney}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#071426] bg-[#D6A84F] hover:bg-[#E2BA6A] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Jeda Pelayaran</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Putar Perjalanan</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleResetMap}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F1E8D5] bg-[#102A43] hover:bg-[#193D5E] border border-[#D6A84F]/30 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Atur Ulang Peta</span>
            </button>

            <button
              type="button"
              onClick={() => setWheelZoomEnabled((v) => !v)}
              aria-pressed={wheelZoomEnabled}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                wheelZoomEnabled
                  ? 'bg-[#4D9A96] text-[#071426] border-[#4D9A96] font-semibold'
                  : 'bg-transparent text-[#F1E8D5]/70 border-[#F1E8D5]/20 hover:text-[#F8F5EE]'
              }`}
            >
              <MousePointerClick className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{wheelZoomEnabled ? 'Zoom Gulir Aktif' : 'Zoom Gulir Nonaktif'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#F1E8D5]/65 mr-1">
              <Layers className="w-3.5 h-3.5 text-[#D6A84F]" aria-hidden="true" />
              <span>Lapisan:</span>
            </span>
            {LAYER_OPTIONS.map((layer) => {
              const active = activeLayers[layer.key];
              return (
                <button
                  key={layer.key}
                  type="button"
                  onClick={() => toggleLayer(layer.key)}
                  aria-pressed={active}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#102A43] text-[#F8F5EE] border-[#D6A84F]/60'
                      : 'bg-transparent text-[#F1E8D5]/50 border-[#F1E8D5]/15 hover:text-[#F1E8D5]'
                  }`}
                >
                  {layer.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 xl:col-span-8 relative min-h-[340px] sm:min-h-[460px] lg:min-h-[580px] rounded border border-[#D6A84F]/30 overflow-hidden bg-[#071426]">
            <div
              ref={mapContainerRef}
              className="w-full h-full min-h-[340px] sm:min-h-[460px] lg:min-h-[580px]"
            />

            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn()}
                aria-label="Perbesar peta"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut()}
                aria-label="Perkecil peta"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden sm:block absolute bottom-4 left-4 z-[400] bg-[#071426]/95 border border-[#D6A84F]/30 rounded px-3.5 py-2.5 text-xs text-[#F1E8D5] space-y-1.5 max-w-xs">
              <div className="font-semibold text-[#D6A84F] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Legenda Atlas</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 border-t-2 border-dashed border-[#D6A84F]" />
                  Jalur Rempah Utama
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B65A4A]/60 border border-[#B65A4A]" />
                  Sabuk Produksi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Ship className="w-3 h-3 text-[#D6A84F]" />
                  Kapal Niaga Aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 border-t border-dashed border-[#4D9A96]" />
                  Angin Muson
                </span>
              </div>
            </div>

            {isPlaying && (
              <div className="absolute top-4 left-4 z-[400] bg-[#071426]/95 border border-[#D6A84F] rounded px-3.5 py-2 text-xs text-[#F8F5EE]">
                Pelayaran Terpandu · Titik {selectedStop.order} dari 8:{' '}
                <strong>{selectedStop.name}</strong>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 xl:col-span-4 bg-[#102A43]/70 border border-[#D6A84F]/25 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#D6A84F] mb-2">
                <span className="font-mono tabular-nums">
                  TITIK 0{selectedStop.order} / 08
                </span>
                <span>{selectedStop.region}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5EE] mb-4">
                {selectedStop.name}
              </h3>

              <div className="mb-5">
                {selectedStop.id === 'maluku' ? (
                  <div className="relative rounded overflow-hidden border border-[#D6A84F]/30 bg-[#071426]">
                    <MuseumImage
                      src={MUSEUM_ASSETS.malukuSpices}
                      alt="Ilustrasi botani arsip cengkeh dan pala Maluku"
                      caption="Cengkeh & Pala Maluku"
                      className="w-full h-36 object-cover"
                    />
                  </div>
                ) : (
                  <SpiceStopIllustration type={selectedStop.illustrationType} />
                )}
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1">
                    Peran Sejarah
                  </div>
                  <p className="text-[#F8F5EE] leading-relaxed">{selectedStop.role}</p>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1">
                    Komoditas Utama
                  </div>
                  <p className="text-[#F1E8D5]/85">
                    {selectedStop.products.join(' · ')}
                  </p>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1">
                    Arti Penting Geografis
                  </div>
                  <p className="text-[#F1E8D5]/80 leading-relaxed">
                    {selectedStop.geographicalImportance}
                  </p>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1">
                    Hubungan Jalur Dagang
                  </div>
                  <p className="text-[#F1E8D5]/80 leading-relaxed">
                    {selectedStop.relationship}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F1E8D5]/15">
                  <p className="text-xs text-[#F1E8D5]/80 leading-relaxed">
                    {selectedStop.shortExplanation}
                  </p>
                  {expandedDetail && (
                    <p className="mt-2 text-xs text-[#F1E8D5]/70 leading-relaxed">
                      {selectedStop.detailedNotes}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setExpandedDetail((prev) => !prev)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#D6A84F] hover:text-[#E2BA6A] cursor-pointer"
                  >
                    {expandedDetail ? (
                      <>
                        <span>Tampilkan lebih ringkas</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Baca catatan sejarah</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D6A84F]/20">
              <div className="text-[11px] text-[#F1E8D5]/60 mb-2 flex items-center gap-1.5">
                <Anchor className="w-3 h-3 text-[#D6A84F]" aria-hidden="true" />
                <span>Pilih titik persinggahan di sepanjang jalur:</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {SPICE_ROUTE_STOPS.map((stop) => {
                  const active = stop.id === selectedStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        if (stop.id !== selectedStop.id) {
                          setPreviousStopId(selectedStop.id);
                        }
                        setSelectedStop(stop);
                        mapRef.current?.panTo(stop.coords, { animate: true });
                      }}
                      className={`px-2 py-2 text-xs font-medium rounded border text-center truncate cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F] font-semibold'
                          : 'bg-[#071426]/70 text-[#F1E8D5]/80 border-[#D6A84F]/20 hover:border-[#D6A84F]/60'
                      }`}
                      title={stop.name}
                    >
                      {stop.order}. {stop.name.split(',')[0].split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
