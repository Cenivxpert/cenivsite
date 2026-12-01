import { useEffect, useRef, useState, type ReactNode } from "react";
import "./mobile-card-stack.css";

const mobileStackQuery = "(max-width: 767px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)";
const scrollStep = 110;

export default function MobileCardStack({ count, className, heading, children }: {
  count: number;
  className: string;
  heading: ReactNode;
  children: (active: number) => ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(mobileStackQuery);
    const element = stage.current;
    const container = element?.parentElement;
    if (!element || !container) return;
    let frame = 0;

    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches) {
          setEntered(false);
          setActive(0);
          return;
        }
        const top = parseFloat(getComputedStyle(element).top);
        const distance = top - container.getBoundingClientRect().top;
        setEntered(distance >= 0);
        setActive(Math.max(0, Math.min(count - 1, Math.floor(distance / scrollStep))));
      });
    };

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
      <div ref={stage} className="mobile-card-stage" data-entered={entered}>
        {heading}
        <div className={className}>{children(active)}</div>
      </div>
      <div className="mobile-card-scroll-space" aria-hidden="true" style={{ height: count * scrollStep }} />
    </div>
  );
}
