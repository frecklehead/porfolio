import gsap from "gsap";
import type { CSSProperties } from "react";

export const motion = {
  duration: 0.65,
  stagger: 0.08,
  ease: "power3.out",
  hover: 0.24,
  cssEase: "cubic-bezier(.22,1,.36,1)",
  rise: { y: 14, opacity: 0.55 },
};

export const motionStyle = {
  "--motion-hover": motion.hover + "s",
  "--motion-duration": motion.duration + "s",
  "--motion-ease": motion.cssEase,
} as CSSProperties;

// Batch only elements entering together, without building a timeline per item.
export function revealGroups(root: HTMLElement) {
  let firstDelivery = true;
  const active = new Set<Animation>();
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    visible.forEach(({ target }, index) => {
      observer.unobserve(target);
      // The opening brush already reveals the first screen of artwork.
      if (target.closest("#art-gallery") && firstDelivery) return;
      const node = target as HTMLElement;
      const offset = node.matches("#work [data-row-spotlight]")
        ? (node.matches(":nth-of-type(even)") ? -12 : 12) : 0;
      const from = node.hasAttribute("data-art-supply")
        ? { translate: (node.dataset.fromX ?? 0) + "px " + (node.dataset.fromY ?? 0) + "px", rotate: (node.dataset.rotate ?? 0) + "deg" }
        : { translate: offset + "px " + motion.rise.y + "px" };
      const animation = node.animate([
        { ...from, opacity: motion.rise.opacity },
        { translate: "0 0", rotate: "0deg", opacity: 1 },
      ], {
        duration: motion.duration * 1000, delay: Math.min(index, 3) * motion.stagger * 1000,
        easing: motion.cssEase,
      });
      active.add(animation);
      animation.onfinish = () => active.delete(animation);
    });
    firstDelivery = false;
  });
  root.querySelectorAll("[data-reveal], [data-about-reveal], [data-art-supply], [data-stagger] > *, #art-gallery button, [data-row-spotlight]")
    .forEach(item => observer.observe(item));
  return () => {
    observer.disconnect();
    active.forEach(animation => animation.cancel());
  };
}

export function pointerMotion(root: HTMLElement) {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  root.querySelectorAll<HTMLElement>("[data-hero-rise] a, .project-sheet").forEach((item) => {
    const tilt = item.matches(".project-sheet");
    const settings = { duration: motion.hover, ease: motion.ease };
    const horizontal = gsap.quickTo(item, tilt ? "rotationY" : "x", settings);
    const vertical = gsap.quickTo(item, tilt ? "rotationX" : "y", settings);
    let bounds: DOMRect;
    item.addEventListener("pointerenter", () => { bounds = item.getBoundingClientRect(); }, options);
    item.addEventListener("pointermove", (event) => {
      if (!bounds || event.pointerType === "touch") return;
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      horizontal(x * (tilt ? 4 : 10));
      vertical(y * (tilt ? -4 : 8));
    }, options);
    item.addEventListener("pointerleave", () => { horizontal(0); vertical(0); }, options);
  });
  return () => listeners.abort();
}
