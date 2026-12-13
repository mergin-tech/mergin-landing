export interface IntroPreset {
  tier: 'mobile' | 'tablet' | 'desktop';
  centerWidth: number;
  depthLayers: number;
  perspectivePx: number;
  depthStepPx: number;
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MonogramTransformTarget {
  initialScale: number;
  targetX: number;
  targetY: number;
}

export function getIntroPreset(viewportWidth: number): IntroPreset {
  if (viewportWidth < 640) {
    return {
      tier: 'mobile',
      centerWidth: Math.min(184, Math.max(132, Math.round(viewportWidth * 0.42))),
      depthLayers: 4,
      perspectivePx: 900,
      depthStepPx: 1.8,
    };
  }

  if (viewportWidth < 1024) {
    return {
      tier: 'tablet',
      centerWidth: 224,
      depthLayers: 6,
      perspectivePx: 1050,
      depthStepPx: 2.0,
    };
  }

  return {
    tier: 'desktop',
    centerWidth: Math.min(280, Math.max(220, Math.round(viewportWidth * 0.185))),
    depthLayers: 9,
    perspectivePx: 1200,
    depthStepPx: 2.0,
  };
}

export function computeMonogramHandoffTransform(
  targetRect: RectLike,
  viewportWidth: number,
  viewportHeight: number,
  centerWidth: number,
): MonogramTransformTarget {
  const safeWidth = Math.max(1, targetRect.width);
  const initialScale = Math.max(0.12, Math.min(1, centerWidth / safeWidth));
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;

  return {
    initialScale,
    targetX: Number((targetCenterX - viewportWidth / 2).toFixed(2)),
    targetY: Number((targetCenterY - viewportHeight / 2).toFixed(2)),
  };
}
