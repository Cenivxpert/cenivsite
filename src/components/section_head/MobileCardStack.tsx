import { useEffect, useRef, useState, type ReactNode } from "react";
import "./mobile-card-stack.css";

const mobileStackQuery = "(max-width: 767px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)";
const scrollStep = 110;
const swipeThreshold = 24;

export default function MobileCardStack({ count, className, heading, pauseOnEntry = false, children }: {
  count: number;
  className: string;
  heading?: ReactNode;
  pauseOnEntry?: boolean;
  children: (active: number, stacked: boolean) => ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(mobileStackQuery);
    const element = stage.current;
    const container = element?.parentElement;
    if (!element || !container) return;
    let frame = 0;
    let lastDistance: number | undefined;
    let entryTimer: number | undefined;

    const releaseEntry = () => {
      window.clearTimeout(entryTimer);
      entryTimer = undefined;
    };
    let gesture: { x: number; y: number; advanced: boolean } | null = null;

    const getDistance = () =>
      parseFloat(getComputedStyle(element).top) - container.getBoundingClientRect().top;
    const getIndex = (distance: number) =>
      Math.max(0, Math.min(count - 1, Math.floor(distance / scrollStep)));

    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setStacked(media.matches);
        if (!media.matches) {
          releaseEntry();
          lastDistance = undefined;
          delete element.dataset.exchanged;
          setEntered(false);
          setActive(0);
          return;
        }
        let distance = getDistance();
        const justArrived = lastDistance !== undefined && lastDistance < -1 &&
          lastDistance >= -window.innerHeight && distance >= 0 &&
          distance < count * scrollStep + element.offsetHeight;
        if (pauseOnEntry && (justArrived || entryTimer !== undefined)) {
          if (justArrived || Math.abs(distance - 1) > 1) {
            releaseEntry();
            entryTimer = window.setTimeout(releaseEntry, 180);
            window.scrollBy({ top: 1 - distance, behavior: "instant" });
          }
          distance = 1;
        }
        lastDistance = distance;
        setEntered(distance >= 0);
        const index = getIndex(distance);
        if (index > 0) element.dataset.exchanged = "true";
        setActive(index);
      });
    };

    const finishSwipe = () => {
      gesture = null;
    };

    const startSwipe = (event: TouchEvent) => {
      finishSwipe();
      if (!media.matches || event.touches.length !== 1) return;
      const distance = getDistance();
      if (distance < -1 || distance > count * scrollStep) return;
      releaseEntry();
      const touch = event.touches[0];
      gesture = { x: touch.clientX, y: touch.clientY, advanced: false };
    };

    const moveSwipe = (event: TouchEvent) => {
      if (!gesture || event.touches.length !== 1 || !event.cancelable) return;
      if (gesture.advanced) {
        event.preventDefault();
        return;
      }

      const touch = event.touches[0];
      const vertical = gesture.y - touch.clientY;
      if (Math.abs(vertical) <= Math.abs(touch.clientX - gesture.x)) {
        finishSwipe();
        return;
      }

      const distance = getDistance();
      const next = getIndex(distance) + Math.sign(vertical);
      if (next < 0 || next >= count) {
        finishSwipe();
        return;
      }

      event.preventDefault();
      if (Math.abs(vertical) < swipeThreshold) return;
      gesture.advanced = true;
      // Land inside the next card's interval without passing through another one.
      window.scrollBy({ top: (next + 0.5) * scrollStep - distance, behavior: "instant" });
      scheduleUpdate();
    };

    element.addEventListener("touchstart", startSwipe, { passive: true });
    element.addEventListener("touchmove", moveSwipe, { passive: false });
    element.addEventListener("touchend", finishSwipe);
    element.addEventListener("touchcancel", finishSwipe);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    media.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      releaseEntry();
      element.removeEventListener("touchstart", startSwipe);
      element.removeEventListener("touchmove", moveSwipe);
      element.removeEventListener("touchend", finishSwipe);
      element.removeEventListener("touchcancel", finishSwipe);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      media.removeEventListener("change", scheduleUpdate);
    };
  }, [count, pauseOnEntry]);

  return (
    <div className="mobile-card-scroll">
      <div ref={stage} className="mobile-card-stage" data-entered={entered}>
        {heading}
        <div className={className}>{children(active, stacked)}</div>
      </div>
      <div className="mobile-card-scroll-space" aria-hidden="true" style={{ height: count * scrollStep }} />
    </div>
  );
}
