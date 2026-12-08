// Shared motion tokens for GSAP and Motion so both engines feel the same.
export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuint: [0.22, 1, 0.36, 1],
  inOutExpo: [0.87, 0, 0.13, 1],
} as const;

export const gsapEase = {
  outExpo: "expo.out",
  outQuint: "quint.out",
  inOutExpo: "expo.inOut",
} as const;

export const dur = {
  micro: 0.3,
  small: 0.5,
  std: 1,
  large: 1.4,
  signature: 2,
} as const;

// GSAP matchMedia conditions used by every scroll-linked component.
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktopMotion: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
} as const;
