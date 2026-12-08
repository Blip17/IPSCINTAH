import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Columns2, MapPin, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  INDONESIA_SPICE_REGIONS,
  IndonesiaSpiceRegion,
} from '../data/tradeData';
import { buildGraticuleGeoJson, loadWorldCountries50m } from '../utils/geoData';
import { MuseumImage } from './MuseumImage';

export const IndonesiaSpiceMap: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  const [selectedRegion, setSelectedRegion] = useState<IndonesiaSpiceRegion>(
    INDONESIA_SPICE_REGIONS[0]
  );
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    let cancelled = false;
    const map = L.map(container, {
      center: [-2.2, 117.5],
      zoom: 4,
      minZoom: 4,
      maxZoom: 8,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    const baseGroup = L.layerGroup().addTo(map);
    L.geoJSON(buildGraticuleGeoJson(10), {
      style: {
        color: '#4D9A96',
        weight: 0.45,
        opacity: 0.16,
        dashArray: '3 5',
      },
      interactive: false,
    }).addTo(baseGroup);

    loadWorldCountries50m()
      .then((world) => {
        if (cancelled || !mapRef.current) return;
        const landLayer = L.geoJSON(world, {
          style: (feat) => {
            const name = String(feat?.properties?.name ?? '');
            const isIndonesia = name === 'Indonesia';
            return {
              fillColor: isIndonesia ? '#234B6E' : '#102438',
              fillOpacity: isIndonesia ? 0.96 : 0.75,
              color: isIndonesia ? '#D6A84F' : '#4D9A96',
              weight: isIndonesia ? 1.1 : 0.5,
              opacity: isIndonesia ? 0.65 : 0.25,
            };
          },
          interactive: false,
        }).addTo(baseGroup);
        landLayer.bringToBack();
      })
      .catch(() => {
        // Fallback graticule and spice corridor remain visible
      });

    L.polyline(
      [
        [-4.52, 129.9],
        [0.75, 127.38],
        [-5.8, 113.0],
        [-2.4, 106.5],
        [-5.4, 105.2],
      ],
      {
        color: '#D6A84F',
        weight: 1.5,
        dashArray: '4 6',
        opacity: 0.55,
        interactive: false,
      }
    ).addTo(map);

    INDONESIA_SPICE_REGIONS.forEach((region) => {
      const marker = L.marker(region.coords, {
        icon: L.divIcon({
          className: '',
          html: `<button type="button" aria-label="${region.number}. ${region.name}" style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:#071426;border:2px solid #D6A84F;color:#F8F5EE;font-weight:700;font-size:12px;box-shadow:0 4px 12px rgba(0,0,0,0.45);cursor:pointer;">${region.number}</button>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        }),
      })
        .bindTooltip(`<strong>${region.number}. ${region.name}</strong><br/>${region.spice}`, {
          className: 'museum-tooltip',
          direction: 'top',
          offset: [0, -14],
        })
        .addTo(map);

      marker.on('click', () => {
        setSelectedRegion(region);
        map.panTo(region.coords, { animate: true });
      });

      markersRef.current.set(region.id, marker);
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!cancelled) map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    INDONESIA_SPICE_REGIONS.forEach((region) => {
      const marker = markersRef.current.get(region.id);
      if (!marker) return;
      const active = region.id === selectedRegion.id;
      marker.setIcon(
        L.divIcon({
          className: '',
          html: `<button type="button" aria-label="${region.number}. ${region.name}" style="display:flex;align-items:center;justify-content:center;width:${
            active ? 36 : 30
          }px;height:${
            active ? 36 : 30
          }px;border-radius:9999px;background:${
            active ? '#D6A84F' : '#071426'
          };border:2px solid ${
            active ? '#F8F5EE' : '#D6A84F'
          };color:${
            active ? '#071426' : '#F8F5EE'
          };font-weight:700;font-size:12px;box-shadow:0 0 ${
            active ? '18px rgba(214,168,79,0.85)' : '10px rgba(0,0,0,0.45)'
          };cursor:pointer;">${region.number}</button>`,
          iconSize: [active ? 36 : 30, active ? 36 : 30],
          iconAnchor: [active ? 18 : 15, active ? 18 : 15],
        })
      );
    });
  }, [selectedRegion]);

  return (
    <section
      id="indonesia-spices"
      className="py-16 md:py-28 bg-[#F8F5EE] text-[#071426] border-t border-[#D6A84F]/25"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#B65A4A] font-semibold mb-3">
              02 · Sentra Rempah Nusantara
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight">
              Peta Persebaran Penghasil Rempah Indonesia
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowComparison((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showComparison
                  ? 'bg-[#071426] text-[#F8F5EE] border-[#071426]'
                  : 'bg-[#F1E8D5] text-[#071426] border-[#071426]/25 hover:border-[#071426]'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showComparison ? 'Tutup Tabel Perbandingan' : 'Bandingkan Keempat Wilayah'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {INDONESIA_SPICE_REGIONS.map((region) => {
            const active = region.id === selectedRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => {
                  setSelectedRegion(region);
                  mapRef.current?.panTo(region.coords, { animate: true });
                }}
                className={`text-left p-4 rounded border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#071426] text-[#F8F5EE] border-[#071426]'
                    : 'bg-[#F1E8D5]/70 text-[#071426] border-[#071426]/15 hover:border-[#D6A84F]'
                }`}
              >
                <div className="text-xs font-mono tabular-nums text-[#D6A84F] mb-1">
                  0{region.number} · {region.islandRegion}
                </div>
                <div className="font-serif text-lg font-semibold leading-snug">
                  {region.name}
                </div>
                <div
                  className={`text-xs mt-1 ${
                    active ? 'text-[#F1E8D5]/80' : 'text-[#071426]/70'
                  }`}
                >
                  {region.spice}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[400px] lg:min-h-[480px] rounded border border-[#071426]/20 overflow-hidden bg-[#071426]">
            <div
              ref={mapContainerRef}
              className="w-full h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[480px]"
            />

            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn()}
                aria-label="Perbesar peta kepulauan"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut()}
                aria-label="Perkecil peta kepulauan"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.setView([-2.2, 117.5], 4, { animate: true })}
                aria-label="Atur ulang tampilan peta Nusantara"
                className="w-10 h-10 flex items-center justify-center bg-[#071426]/95 text-[#F8F5EE] border border-[#D6A84F]/40 rounded hover:border-[#D6A84F] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <article className="lg:col-span-5 bg-[#F1E8D5] border border-[#071426]/15 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#B65A4A] font-semibold mb-2">
                <span>WILAYAH 0{selectedRegion.number}</span>
                <span>{selectedRegion.islandRegion}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#071426] mb-1">
                {selectedRegion.name}
              </h3>
              <p className="font-serif italic text-lg text-[#102A43] mb-4">
                {selectedRegion.spice}
              </p>

              <div className="mb-5 rounded overflow-hidden border border-[#071426]/20 bg-[#F8F5EE]">
                <MuseumImage
                  src={selectedRegion.image}
                  alt={`Ilustrasi botani ${selectedRegion.spice} dari ${selectedRegion.name}`}
                  caption={`${selectedRegion.name} — ${selectedRegion.spice}`}
                  className="w-full h-48 object-cover"
                />
              </div>

              <dl className="space-y-3.5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#102A43] font-semibold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B65A4A]" aria-hidden="true" />
                    <span>Letak Geografis</span>
                  </dt>
                  <dd className="text-[#071426]/85 mt-0.5 leading-relaxed">
                    {selectedRegion.locationSummary}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#102A43] font-semibold">
                    Makna Sejarah
                  </dt>
                  <dd className="text-[#071426]/85 mt-0.5 leading-relaxed">
                    {selectedRegion.historicalSignificance}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#102A43] font-semibold">
                    Mengapa Menjadi Penghasil Utama
                  </dt>
                  <dd className="text-[#071426]/85 mt-0.5 leading-relaxed">
                    {selectedRegion.whyProducer}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </div>

        {showComparison && (
          <div className="mt-8 overflow-x-auto bg-[#F1E8D5] border border-[#071426]/20 rounded">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#071426]/20 bg-[#071426] text-[#F8F5EE]">
                  <th className="py-3.5 px-4 font-serif font-medium">Wilayah</th>
                  <th className="py-3.5 px-4 font-serif font-medium">Rempah Utama</th>
                  <th className="py-3.5 px-4 font-serif font-medium">Keunggulan Iklim & Tanah</th>
                  <th className="py-3.5 px-4 font-serif font-medium">Peran Perdagangan Dunia</th>
                </tr>
              </thead>
              <tbody>
                {INDONESIA_SPICE_REGIONS.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedRegion(item)}
                    className={`border-b border-[#071426]/10 cursor-pointer transition-colors ${
                      item.id === selectedRegion.id
                        ? 'bg-[#D6A84F]/25'
                        : 'hover:bg-[#F8F5EE]/70'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-semibold">
                      {item.number}. {item.name}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#B65A4A]">{item.spice}</td>
                    <td className="py-3.5 px-4 text-[#071426]/80">{item.climateSoil}</td>
                    <td className="py-3.5 px-4 text-[#071426]/80">{item.tradeRole}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
