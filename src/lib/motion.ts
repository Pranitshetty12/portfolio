/**
 * Motion values, matched to the Magic UI portfolio:
 * - BlurFade: 0.4 s, ease-out, 6 px offset, 6 px blur, 0.04 s base delay.
 * - Each element on the page is staggered by BLUR_FADE_DELAY.
 * - Dock magnification: 40 → 60 px within 100 px of the pointer, on a light spring.
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const BLUR_FADE_DELAY = 0.04;

export const DOCK: {
  base: number;
  magnified: number;
  distance: number;
  spring: { mass: number; stiffness: number; damping: number };
} = {
  base: 40,
  magnified: 60,
  distance: 100,
  spring: { mass: 0.1, stiffness: 150, damping: 12 },
};
