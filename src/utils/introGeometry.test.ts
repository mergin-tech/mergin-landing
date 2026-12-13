import test from 'node:test';
import assert from 'node:assert/strict';
import { computeMonogramHandoffTransform, getIntroPreset } from './introGeometry.ts';

test('getIntroPreset scales layers, perspective, and size cleanly across viewports', () => {
  const mobile = getIntroPreset(390);
  assert.equal(mobile.tier, 'mobile');
  assert.equal(mobile.depthLayers, 4);
  assert.equal(mobile.perspectivePx, 900);
  assert.ok(mobile.centerWidth >= 132 && mobile.centerWidth <= 184);

  const tablet = getIntroPreset(768);
  assert.equal(tablet.tier, 'tablet');
  assert.equal(tablet.depthLayers, 6);

  const desktop = getIntroPreset(1440);
  assert.equal(desktop.tier, 'desktop');
  assert.equal(desktop.depthLayers, 9);
  assert.equal(desktop.perspectivePx, 1200);
});

test('computeMonogramHandoffTransform matches target bounding box center and scale accurately', () => {
  const desktopTransform = computeMonogramHandoffTransform(
    { left: 547, top: 342, width: 979.2, height: 620.16 },
    1440,
    900,
    266,
  );

  // Target center is (547 + 489.6, 342 + 310.08) = (1036.6, 652.08)
  // Viewport center is (720, 450) -> delta (316.6, 202.08)
  assert.equal(desktopTransform.targetX, 316.6);
  assert.equal(desktopTransform.targetY, 202.08);
  assert.ok(Math.abs(desktopTransform.initialScale - 266 / 979.2) < 0.001);

  const mobileTransform = computeMonogramHandoffTransform(
    { left: -10, top: 520, width: 487.5, height: 308.75 },
    390,
    844,
    164,
  );
  assert.ok(mobileTransform.initialScale > 0.3 && mobileTransform.initialScale < 0.36);
});
