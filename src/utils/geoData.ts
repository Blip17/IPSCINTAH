import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, GeoJsonProperties, Geometry } from 'geojson';

let cachedWorld110: FeatureCollection<Geometry, GeoJsonProperties> | null = null;
let cachedWorld50: FeatureCollection<Geometry, GeoJsonProperties> | null = null;

export async function loadWorldCountries110m(): Promise<
  FeatureCollection<Geometry, GeoJsonProperties>
> {
  if (cachedWorld110) return cachedWorld110;
  const mod = await import('world-atlas/countries-110m.json', {
    with: { type: 'json' },
  });
  const topo = (mod.default ?? mod) as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  cachedWorld110 = feature(topo, topo.objects.countries) as FeatureCollection<
    Geometry,
    GeoJsonProperties
  >;
  return cachedWorld110;
}

export async function loadWorldCountries50m(): Promise<
  FeatureCollection<Geometry, GeoJsonProperties>
> {
  if (cachedWorld50) return cachedWorld50;
  const mod = await import('world-atlas/countries-50m.json', {
    with: { type: 'json' },
  });
  const topo = (mod.default ?? mod) as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  cachedWorld50 = feature(topo, topo.objects.countries) as FeatureCollection<
    Geometry,
    GeoJsonProperties
  >;
  return cachedWorld50;
}

/**
 * Generates clean latitude/longitude graticule lines for historical atlas styling.
 */
export function buildGraticuleGeoJson(step = 15): FeatureCollection {
  const features: GeoJSON.Feature[] = [];

  for (let lon = -180; lon <= 180; lon += step) {
    const coords: [number, number][] = [];
    for (let lat = -80; lat <= 80; lat += 5) {
      coords.push([lon, lat]);
    }
    features.push({
      type: 'Feature',
      properties: { kind: lon === 0 ? 'prime' : 'meridian' },
      geometry: { type: 'LineString', coordinates: coords },
    });
  }

  for (let lat = -75; lat <= 75; lat += step) {
    const coords: [number, number][] = [];
    for (let lon = -180; lon <= 180; lon += 5) {
      coords.push([lon, lat]);
    }
    features.push({
      type: 'Feature',
      properties: { kind: lat === 0 ? 'equator' : 'parallel' },
      geometry: { type: 'LineString', coordinates: coords },
    });
  }

  return { type: 'FeatureCollection', features };
}

/**
 * Smoothly interpolates a list of [lat, lng] waypoints into a denser curve
 * using Catmull-Rom blending for animated maritime and caravan paths.
 */
export function interpolatePath(
  waypoints: [number, number][],
  subdivisions = 14
): [number, number][] {
  if (waypoints.length < 2) return waypoints;
  const result: [number, number][] = [];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const p0 = waypoints[Math.max(0, i - 1)];
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    const p3 = waypoints[Math.min(waypoints.length - 1, i + 2)];

    for (let s = 0; s < subdivisions; s++) {
      const t = s / subdivisions;
      const t2 = t * t;
      const t3 = t2 * t;

      const lat =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const lng =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);

      result.push([lat, lng]);
    }
  }
  result.push(waypoints[waypoints.length - 1]);
  return result;
}
