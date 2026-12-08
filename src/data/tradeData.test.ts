import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, test } from 'node:test';
import {
  COMMERCE_TYPES,
  GREAT_DEPRESSION_CHAIN,
  INDONESIA_SPICE_REGIONS,
  INDUSTRIAL_NODES,
  MARITIME_FACTORS,
  MUSEUM_ASSETS,
  SILK_LAND_PATH,
  SILK_MARITIME_PATH,
  SILK_ROAD_STOPS,
  SPICE_ROUTE_SEGMENTS,
  SPICE_ROUTE_STOPS,
  TRADE_POLICIES,
} from './tradeData.ts';
import {
  buildGraticuleGeoJson,
  interpolatePath,
  loadWorldCountries110m,
  loadWorldCountries50m,
} from '../utils/geoData.ts';

describe('Curriculum Data Integrity', () => {
  test('Spice Route contains all 8 required stops in sequential order', () => {
    assert.equal(SPICE_ROUTE_STOPS.length, 8);
    assert.deepEqual(
      SPICE_ROUTE_STOPS.map((s) => s.order),
      [1, 2, 3, 4, 5, 6, 7, 8]
    );
    assert.equal(SPICE_ROUTE_STOPS[0].name, 'Maluku');
    assert.ok(SPICE_ROUTE_STOPS[7].name.includes('Venesia'));
  });

  test('Spice Route segments reference valid stop IDs', () => {
    const validIds = new Set(SPICE_ROUTE_STOPS.map((s) => s.id));
    for (const seg of SPICE_ROUTE_SEGMENTS) {
      assert.ok(validIds.has(seg.from));
      assert.ok(validIds.has(seg.to));
      assert.ok(seg.waypoints.length >= 2);
    }
  });

  test('Indonesia Spice Production covers the 4 required regions', () => {
    assert.equal(INDONESIA_SPICE_REGIONS.length, 4);
    assert.deepEqual(
      INDONESIA_SPICE_REGIONS.map((r) => r.name),
      ['Lampung', 'Bangka Belitung', 'Ternate dan Tidore', 'Kepulauan Banda']
    );
  });

  test('Silk Road separates 8 Land stops and 6 Maritime stops cleanly', () => {
    const land = SILK_ROAD_STOPS.filter((s) => s.type === 'land');
    const maritime = SILK_ROAD_STOPS.filter((s) => s.type === 'maritime');
    assert.equal(land.length, 8);
    assert.equal(maritime.length, 6);
    assert.equal(SILK_LAND_PATH.length, 8);
    assert.ok(SILK_MARITIME_PATH.length >= 6);
  });

  test('Maritime factors, Trade policies, Industrial nodes, Depression chain, and Commerce models are complete', () => {
    assert.equal(MARITIME_FACTORS.length, 6);
    assert.equal(TRADE_POLICIES.length, 6);
    assert.equal(INDUSTRIAL_NODES.length, 6);
    assert.equal(GREAT_DEPRESSION_CHAIN.length, 10);
    assert.deepEqual(
      COMMERCE_TYPES.map((c) => c.code),
      ['B2B', 'B2C', 'C2C', 'C2B']
    );
  });
});

describe('Asset & Cartographic Integrity', () => {
  test('All museum illustration files exist on disk', () => {
    const root = path.resolve(process.cwd());
    for (const assetPath of Object.values(MUSEUM_ASSETS)) {
      const fullPath = path.join(root, assetPath);
      assert.ok(fs.existsSync(fullPath), `Missing asset: ${fullPath}`);
    }
  });

  test('Graticule and path interpolation produce valid coordinates', () => {
    const graticule = buildGraticuleGeoJson(30);
    assert.ok(graticule.features.length > 10);

    const smooth = interpolatePath(
      [
        [-1.5, 127.8],
        [-6.8, 110.4],
        [2.2, 102.2],
      ],
      8
    );
    assert.equal(smooth.length, 17);
    for (const [lat, lng] of smooth) {
      assert.ok(Number.isFinite(lat));
      assert.ok(Number.isFinite(lng));
    }
  });

  test('Bundled world-atlas 110m and 50m datasets load cleanly', async () => {
    const world110 = await loadWorldCountries110m();
    const world50 = await loadWorldCountries50m();
    assert.ok(world110.features.length > 150);
    assert.ok(world50.features.length > 200);
  });
});
