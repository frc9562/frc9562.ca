let lockCount = 0;
let previousOverflow = "";

export function lockPageScroll() {
  const root = document.documentElement;
  if (lockCount === 0) {
    previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
  }
  lockCount += 1;

  return () => {
    lockCount -= 1;
    if (lockCount === 0) root.style.overflow = previousOverflow;
  };
}
