"use client";
import { useEffect, useRef, useState } from "react";

type Opts = { threshold?: number; rootMargin?: string; triggerOnce?: boolean };

export function useInView<T extends Element>({ threshold = 0.3, rootMargin = "0px 0px -80px 0px", triggerOnce = true }: Opts = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) io.disconnect();
        } else if (!triggerOnce) setInView(false);
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, triggerOnce]);
  return [ref, inView] as const;
}
