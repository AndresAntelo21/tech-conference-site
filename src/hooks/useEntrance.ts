import { animate } from "motion/mini";
import { useLayoutEffect, useRef } from "react";

export function useEntrance<T extends HTMLElement>(
  key: string | boolean,
  offset = 8,
) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !key ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animation = animate(
      node,
      { opacity: [0, 1], transform: ["translateY(" + offset + "px)", "none"] },
      { duration: 0.2, ease: "easeOut" },
    );
    return () => animation.cancel();
  }, [key, offset]);
  return ref;
}
