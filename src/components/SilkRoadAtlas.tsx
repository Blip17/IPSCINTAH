import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Anchor,
  Minus,
  Mountain,
  MousePointerClick,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  MUSEUM_ASSETS,
  SILK_LAND_PATH,
  SILK_MARITIME_PATH,
  SILK_ROAD_STOPS,
  SilkRoadStop,
} from '../data/tradeData';
import {
  buildGraticuleGeoJson,
  interpolatePath,
  loadWorldCountries110m,
} from '../utils/geoData';
import { MuseumImage } from './MuseumImage';

type RouteFilter = 'both' | 'land' | 'maritime';

export const SilkRoadAtlas: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<{
    landRoute: L.LayerGroup;
    maritimeRoute: L.LayerGroup;
    landMarkers: L.LayerGroup;
    maritimeMarkers: L.LayerGroup;
    movers: L.LayerGroup;
  } | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());

  const [filter, setFilter] = useState<RouteFilter>('both');
  const [selectedStop, setSelectedStop] = useState<SilkRoadStop>(SILK_ROAD_STOPS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState(false);

  const landPts = useMemo(() => interpolatePath(SILK_LAND_PATH, 16), []);
  const seaPts = useMemo(() => interpolatePath(SILK_MARITIME_PATH, 16), []);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    let cancelled = false;
    const map = L.map(container, {
      center: [26, 72],
      zoom: 3,
      minZoom: 2,
      maxZoom: 7,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    const baseGroup = L.layerGroup().addTo(map);
    L.geoJSON(buildGraticuleGeoJson(15), {
      style: {
        color: '#D6A84F',
        weight: 0.45,
        opacity: 0.16,
        dashArray: '3 5',
      },
      interactive: false,
    }).addTo(baseGroup);

    loadWorldCountries110m()
      .then((world) => {
        if (cancelled || !mapRef.current) return;
        const landLayer = L.geoJSON(world, {
          style: {
            fillColor: '#152F4A',
            fillOpacity: 0.95,
            color: '#D6A84F',
            weight: 0.65,
            opacity: 0.35,
          },
          interactive: false,
        }).addTo(baseGroup);
        landLayer.bringToBack();
      })
      .catch(() => {
        // Fallback graticule + route overlays remain interactive
      });

    const groups = {
      landRoute: L.layerGroup().addTo(map),
      maritimeRoute: L.layerGroup().addTo(map),
      landMarkers: L.layerGroup().addTo(map),
      maritimeMarkers: L.layerGroup().addTo(map),
      movers: L.layerGroup().addTo(map),
    };
    layersRef.current = groups;

    L.polyline(landPts, {
      color: '#B65A4A',
      weight: 3,
      opacity: 0.85,
      dashArray: '7 5',
    }).addTo(groups.landRoute);

    L.polyline(seaPts, {
      color: '#4D9A96',
      weight: 3,
      opacity: 0.85,
      dashArray: '5 5',
    }).addTo(groups.maritimeRoute);

    SILK_ROAD_STOPS.forEach((stop) => {
      const targetGroup =
        stop.type === 'land' ? groups.landMarkers : groups.maritimeMarkers;
      const color = stop.type === 'land' ? '#B65A4A' : '#4D9A96';

      const marker = L.marker(stop.coords, {
        icon: L.divIcon({
          className: '',
          html: `<button type="button" aria-label="${stop.number}. ${stop.name}" style="display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:9999px;background:#071426;border:2px solid ${color};color:#F8F5EE;font-weight:700;font-size:11px;cursor:pointer;">${stop.number}</button>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        }),
      })
        .bindTooltip(
          `<strong>${stop.number}. ${stop.name}</strong><br/>${
            stop.type === 'land' ? 'Land Silk Road' : 'Maritime Silk Road'
          }`,
          { className: 'museum-tooltip', direction: 'top', offset: [0, -12] }
        )
        .addTo(targetGroup);

      marker.on('click', () => {
        setIsPlaying(false);
        setSelectedStop(stop);
      });

      markerMapRef.current.set(stop.id, marker);
    });

    const caravan = L.marker(landPts[0], {
      interactive: false,
      icon: L.divIcon({
        className: '',
        html: `<div style="width:20px;height:20px;border-radius:9999px;background:#B65A4A;border:2px solid #F8F5EE;box-shadow:0 0 12px rgba(182,90,74,0.8);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
    }).addTo(groups.movers);

    const junkShip = L.marker(seaPts[0], {
      interactive: false,
      icon: L.divIcon({
        className: '',
        html: `<div style="width:20px;height:20px;border-radius:9999px;background:#4D9A96;border:2px solid #F8F5EE;box-shadow:0 0 12px rgba(77,154,150,0.8);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
    }).addTo(groups.movers);

    let rafId = 0;
    const start = performance.now();
    const step = (now: number) => {
      if (cancelled) return;
      const elapsed = (now - start) / 1000;
      const pLand = (elapsed * 0.05) % 1;
      const pSea = (elapsed * 0.06 + 0.3) % 1;
      caravan.setLatLng(
        landPts[Math.min(landPts.length - 1, Math.floor(pLand * landPts.length))]
      );
      junkShip.setLatLng(
        seaPts[Math.min(seaPts.length - 1, Math.floor(pSea * seaPts.length))]
      );
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    const resizeObserver = new ResizeObserver(() => {
      if (!cancelled) map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
      markerMapRef.current.clear();
    };
  }, [landPts, seaPts]);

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

    const showLand = filter === 'both' || filter === 'land';
    const showSea = filter === 'both' || filter === 'maritime';

    [groups.landRoute, groups.landMarkers].forEach((g) => {
      if (showLand && !map.hasLayer(g)) map.addLayer(g);
      if (!showLand && map.hasLayer(g)) map.removeLayer(g);
    });
    [groups.maritimeRoute, groups.maritimeMarkers].forEach((g) => {
      if (showSea && !map.hasLayer(g)) map.addLayer(g);
      if (!showSea && map.hasLayer(g)) map.removeLayer(g);
    });
  }, [filter]);

  useEffect(() => {
    SILK_ROAD_STOPS.forEach((stop) => {
      const marker = markerMapRef.current.get(stop.id);
      if (!marker) return;
      const isSelected = stop.id === selectedStop.id;
      const baseColor = stop.type === 'land' ? '#B65A4A' : '#4D9A96';
      marker.setIcon(
        L.divIcon({
          className: '',
          html: `<button type="button" aria-label="${stop.number}. ${stop.name}" style="display:flex;align-items:center;justify-content:center;width:${
            isSelected ? 32 : 26
          }px;height:${
            isSelected ? 32 : 26
          }px;border-radius:9999px;background:${
            isSelected ? baseColor : '#071426'
          };border:2px solid ${
            isSelected ? '#F8F5EE' : baseColor
          };color:#F8F5EE;font-weight:700;font-size:11px;box-shadow:0 0 ${
            isSelected ? '16px rgba(248,245,238,0.65)' : '8px rgba(0,0,0,0.45)'
          };cursor:pointer;">${stop.number}</button>`,
          iconSize: [isSelected ? 32 : 26, isSelected ? 32 : 26],
          iconAnchor: [isSelected ? 16 : 13, isSelected ? 16 : 13],
        })
      );
    });
  }, [selectedStop]);

  useEffect(() => {
    if (!isPlaying) return;
    const pool =
      filter === 'both'
        ? SILK_ROAD_STOPS
        : SILK_ROAD_STOPS.filter((s) => s.type === filter);

    const timer = window.setInterval(() => {
      setSelectedStop((curr) => {
        const idx = pool.findIndex((s) => s.id === curr.id);
        if (idx === -1) return pool[0];
        if (idx >= pool.length - 1) {
          setIsPlaying(false);
          return curr;
        }
        const next = pool[idx + 1];
        mapRef.current?.panTo(next.coords, { animate: true });
        return next;
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, [isPlaying, filter]);

  const visibleStops =
    filter === 'both'
      ? SILK_ROAD_STOPS
      : SILK_ROAD_STOPS.filter((s) => s.type === filter);

  return (
    <section
      id="silk-road"
      className="py-16 md:py-28 bg-[#102A43] text-[#F8F5EE] border-t border-[#D6A84F]/20"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
              03 · Overland & Oceanic Networks
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              The Silk Road: Land & Maritime Corridors
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#F1E8D5]/80 max-w-xl leading-relaxed">
            Distinguish between the overland caravan trails stretching from Chang’an to
            Constantinople and the maritime sea lanes sailing from Guangzhou through the
            Strait of Malacca to the Red Sea.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#F1E8D5]/15">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (isPlaying) {
                  setIsPlaying(false);
                } else {
                  setSelectedStop(visibleStops[0]);
                  setIsPlaying(true);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#071426] bg-[#D6A84F] hover:bg-[#E2BA6A] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause Journey' : 'Play Journey'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFilter('both');
                setSelectedStop(SILK_ROAD_STOPS[0]);
                mapRef.current?.setView([26, 72], 3, { animate: true });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F1E8D5] bg-[#071426] border border-[#D6A84F]/30 rounded hover:border-[#D6A84F] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Map</span>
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
              <span>{wheelZoomEnabled ? 'Wheel Zoom On' : 'Wheel Zoom Off'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#071426] rounded border border-[#D6A84F]/25">
            {(
              [
                { id: 'both', label: 'Compare Both Routes' },
                { id: 'land', label: 'Land Silk Road (1–8)' },
                { id: 'maritime', label: 'Maritime Silk Road (9–14)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setFilter(tab.id);
                  if (tab.id === 'land') setSelectedStop(SILK_ROAD_STOPS[0]);
                  if (tab.id === 'maritime') setSelectedStop(SILK_ROAD_STOPS[8]);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#D6A84F] text-[#071426] font-semibold'
                    : 'text-[#F1E8D5]/75 hover:text-[#F8F5EE]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          <div className="lg:col-span-7 xl:col-span-8 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded border border-[#D6A84F]/30 overflow-hidden bg-[#071426]">
            <div
              ref={mapContainerRef}
              className="w-full h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px]"
            />

            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn()}
                aria-label="Zoom in Silk Road map"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut()}
                aria-label="Zoom out Silk Road map"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden sm:flex absolute bottom-4 left-4 z-[400] bg-[#071426]/95 border border-[#D6A84F]/30 rounded px-3.5 py-2.5 text-xs text-[#F1E8D5] flex-wrap gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="w-5 border-t-2 border-dashed border-[#B65A4A]" />
                Land Silk Road (1–8)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 border-t-2 border-dashed border-[#4D9A96]" />
                Maritime Silk Road (9–14)
              </span>
            </div>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4 bg-[#071426] border border-[#D6A84F]/25 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span
                  className={`font-semibold uppercase tracking-wider ${
                    selectedStop.type === 'land' ? 'text-[#B65A4A]' : 'text-[#4D9A96]'
                  }`}
                >
                  {selectedStop.type === 'land'
                    ? 'A. Land Silk Road'
                    : 'B. Maritime Silk Road'}
                </span>
                <span className="font-mono tabular-nums text-[#F1E8D5]/65">
                  STOP {String(selectedStop.number).padStart(2, '0')} / 14
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5EE] mb-1">
                {selectedStop.name}
              </h3>
              <p className="text-xs text-[#D6A84F] mb-4">{selectedStop.region}</p>

              <div className="mb-5 rounded overflow-hidden border border-[#D6A84F]/25">
                <MuseumImage
                  src={
                    selectedStop.type === 'land'
                      ? MUSEUM_ASSETS.silkCaravan
                      : MUSEUM_ASSETS.maritimeShip
                  }
                  alt={
                    selectedStop.type === 'land'
                      ? 'Silk Road desert merchant caravan'
                      : 'Maritime trading ship navigating sea corridor'
                  }
                  caption={selectedStop.name}
                  className="w-full h-36 object-cover"
                />
              </div>

              <div className="space-y-3.5 text-sm">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-0.5">
                    Historical Function
                  </div>
                  <p className="text-[#F8F5EE] leading-relaxed">{selectedStop.role}</p>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-0.5">
                    Traded Goods
                  </div>
                  <p className="text-[#F1E8D5]/85">{selectedStop.goods.join(' · ')}</p>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-0.5">
                    Geographical Setting
                  </div>
                  <p className="text-[#F1E8D5]/80 leading-relaxed">
                    {selectedStop.geographyNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F1E8D5]/15">
              <div className="grid grid-cols-7 gap-1.5">
                {SILK_ROAD_STOPS.map((stop) => {
                  const hidden =
                    (filter === 'land' && stop.type !== 'land') ||
                    (filter === 'maritime' && stop.type !== 'maritime');
                  const active = stop.id === selectedStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      disabled={hidden}
                      onClick={() => {
                        setIsPlaying(false);
                        setSelectedStop(stop);
                        mapRef.current?.panTo(stop.coords, { animate: true });
                      }}
                      title={`${stop.number}. ${stop.name}`}
                      className={`py-2 text-xs font-mono tabular-nums rounded border transition-colors ${
                        hidden
                          ? 'opacity-25 border-[#F1E8D5]/10 cursor-not-allowed'
                          : active
                          ? stop.type === 'land'
                            ? 'bg-[#B65A4A] text-[#F8F5EE] border-[#F8F5EE] cursor-pointer font-bold'
                            : 'bg-[#4D9A96] text-[#071426] border-[#F8F5EE] cursor-pointer font-bold'
                          : 'bg-[#102A43] text-[#F1E8D5] border-[#D6A84F]/20 hover:border-[#D6A84F] cursor-pointer'
                      }`}
                    >
                      {stop.number}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#071426]/85 border border-[#B65A4A]/45 rounded p-6">
            <div className="flex items-center gap-2.5 text-[#B65A4A] mb-3">
              <Mountain className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#F8F5EE]">
                Land Silk Road: Advantages & Challenges
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1.5">
                  Advantages
                </div>
                <ul className="space-y-1.5 text-[#F1E8D5]/85">
                  <li>· Connects inland empires directly without ocean voyages.</li>
                  <li>· Oasis towns (Dunhuang, Kashgar, Samarkand) fostered cultural & technological exchange.</li>
                  <li>· Well-suited for lightweight, high-value cargo like silk rolls and paper.</li>
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#B65A4A] font-semibold mb-1.5">
                  Challenges
                </div>
                <ul className="space-y-1.5 text-[#F1E8D5]/80">
                  <li>· Harsh deserts (Taklamakan) and high mountain passes.</li>
                  <li>· Limited camel/pack-animal cargo capacity compared with ships.</li>
                  <li>· Multiple tolls and bandit risks across changing kingdoms.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#071426]/85 border border-[#4D9A96]/45 rounded p-6">
            <div className="flex items-center gap-2.5 text-[#4D9A96] mb-3">
              <Anchor className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#F8F5EE]">
                Maritime Silk Road: Advantages & Challenges
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1.5">
                  Advantages
                </div>
                <ul className="space-y-1.5 text-[#F1E8D5]/85">
                  <li>· Ships carry far heavier, bulkier cargo such as ceramics and spices.</li>
                  <li>· Predictable seasonal monsoon winds lowered long-distance transport costs.</li>
                  <li>· Fewer territorial border taxes than overland caravan corridors.</li>
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold mb-1.5">
                  Challenges
                </div>
                <ul className="space-y-1.5 text-[#F1E8D5]/80">
                  <li>· Storms, reefs, and seasonal wind waits in port cities.</li>
                  <li>· Piracy threats near narrow passages such as the Strait of Malacca.</li>
                  <li>· Requires strong shipbuilding, navigation, and safe harbor logistics.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
