let cleanup: (() => void) | undefined;

export function headerToggleOnScroll() {
  cleanup?.();
  const header = document.querySelector<HTMLElement>("header");
  if (!header) return;

  let lastY = window.scrollY;
  let distance = 0;
  let direction = 0;
  let hidden = false;
  let frame: number | undefined;
  let height = header.offsetHeight;

  function update() {
    frame = undefined;
    const y = Math.max(0, window.scrollY);
    const delta = y - lastY;
    lastY = y;
    if (!delta) return;
    const nextDirection = Math.sign(delta);
    distance = nextDirection === direction ? distance + Math.abs(delta) : Math.abs(delta);
    direction = nextDirection;
    if (distance < 12 && y > height) return;
    const nextHidden = direction > 0 && y > height;
    if (nextHidden !== hidden) {
      hidden = nextHidden;
      header!.classList.toggle("header-hidden", hidden);
    }
  }
  function onScroll() {
    if (frame === undefined) frame = requestAnimationFrame(update);
  }
  function onResize() { height = header!.offsetHeight; }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  cleanup = () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    if (frame !== undefined) cancelAnimationFrame(frame);
    header.classList.remove("header-hidden");
  };
}
