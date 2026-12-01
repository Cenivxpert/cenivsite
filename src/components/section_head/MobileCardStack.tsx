import { useEffect, useRef, useState, type ReactNode } from "react";
import "./mobile-card-stack.css";

const mobileStackQuery = "(max-width: 767px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)";
const scrollStep = 110;
const swipeThreshold = 24;

export default function MobileCardStack({ count, className, heading, children }: {
  count: number;
  className: string;
  heading?: ReactNode;
  children: (active: number, stacked: boolean, previous: number) => ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);
  const [stacked, setStacked] = useState(false);
  const [previous, setPrevious] = useState(-1);

  useEffect(() => {
    const media = window.matchMedia(mobileStackQuery);
    const element = stage.current;
    const container = element?.parentElement;
    if (!element || !container) return;
    let frame = 0;
    let currentIndex = 0;
    let lastDistance: number | undefined;
    let entryTimer: number | undefined;
    let entryStop: number | undefined;
    const scrollLength = count * scrollStep;

    const releaseEntry = () => {
      window.clearTimeout(entryTimer);
      entryTimer = undefined;
      entryStop = undefined;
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
          currentIndex = 0;
          setPrevious(-1);
          setActive(0);
          return;
        }
        let distance = getDistance();
        const arrivingFromAbove = lastDistance !== undefined && lastDistance < -1 &&
          lastDistance >= -window.innerHeight && distance >= 0 &&
          distance < scrollLength + element.offsetHeight;
        const arrivingFromBelow = lastDistance !== undefined && lastDistance > scrollLength + 1 &&
          lastDistance <= scrollLength + window.innerHeight && distance <= scrollLength &&
          distance > -element.offsetHeight;
        const stop = entryStop ?? (arrivingFromAbove ? 1 : arrivingFromBelow ? scrollLength - 1 : undefined);

        if (stop !== undefined) {
          if (entryStop === undefined || Math.abs(distance - stop) > 1) {
            window.clearTimeout(entryTimer);
            entryStop = stop;
            entryTimer = window.setTimeout(releaseEntry, 180);
            window.scrollBy({ top: stop - distance, behavior: "instant" });
          }
          distance = stop;
        }
        lastDistance = distance;
        setEntered(distance >= 0);
        const index = getIndex(distance);
        if (index !== currentIndex) {
          element.dataset.exchanged = "true";
          setPrevious(currentIndex);
          currentIndex = index;
          setActive(index);
        }
      });
    };

    const finishSwipe = () => {
      gesture = null;
      document.removeEventListener("touchmove", moveSwipe);
    };

    const startSwipe = (event: TouchEvent) => {
      finishSwipe();
      if (!media.matches || event.touches.length !== 1) return;
      if (event.target instanceof Element &&
          event.target.closest('#ceniv-mobile-navigation, [role="dialog"]')) return;
      const distance = getDistance();
      if (distance < -1 || distance > scrollLength) return;
      releaseEntry();
      const touch = event.touches[0];
      gesture = { x: touch.clientX, y: touch.clientY, advanced: false };
      document.addEventListener("touchmove", moveSwipe, { passive: false });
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

    document.addEventListener("touchstart", startSwipe, { passive: true });
    document.addEventListener("touchend", finishSwipe);
    document.addEventListener("touchcancel", finishSwipe);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    media.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      releaseEntry();
      document.removeEventListener("touchstart", startSwipe);
      finishSwipe();
      document.removeEventListener("touchend", finishSwipe);
      document.removeEventListener("touchcancel", finishSwipe);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      media.removeEventListener("change", scheduleUpdate);
    };
  }, [count]);

  return (
    <div className="mobile-card-scroll">
      <div ref={stage} className="mobile-card-stage" data-entered={entered}>
        {heading}
        <div className={className}>{children(active, stacked, previous)}</div>
      </div>
      <div className="mobile-card-scroll-space" aria-hidden="true" style={{ height: count * scrollStep }} />
    </div>
  );
}
