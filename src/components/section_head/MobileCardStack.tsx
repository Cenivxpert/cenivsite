import { useEffect, useRef, useState, type ReactNode } from "react";
import "./mobile-card-stack.css";

const mobileStackQuery = "(max-width: 767px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)";
const scrollStep = 80;

export default function MobileCardStack({ count, className, children }: {
  count: number;
  className: string;
  children: (active: number) => ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const media = window.matchMedia(mobileStackQuery);
    const element = stage.current;
    if (!element) return;
    let frame = 0;

    function scheduleUpdate() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches) {
          setActive(0);
          return;
        }
        const top = parseFloat(getComputedStyle(element!).top);
        const distance = top - element!.parentElement!.getBoundingClientRect().top;
        setActive(Math.max(0, Math.min(count - 1, Math.floor(distance / scrollStep))));
      });
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    media.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      media.removeEventListener("change", scheduleUpdate);
    };
  }, [count]);

  return (
    <div className="mobile-card-scroll">
      <div ref={stage} className={className}>
        {children(active)}
      </div>
      <div className="mobile-card-scroll-space" aria-hidden="true" style={{ height: count * scrollStep }} />
    </div>
  );
}
