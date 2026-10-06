"use client";

import { useEffect, useRef, useState } from "react";

interface Item {
  id: string;
  title: string;
}

/**
 * Sticky case-study side nav with scroll-spy.
 * - Active item: ink color + a purple marker that slides between items.
 * - Inactive items stay muted; hover brightens them.
 * - Marker position is measured from the DOM so it survives wrapped (2-line) labels.
 */
export default function SectionNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const listRef = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState<{ top: number; height: number }>({ top: 0, height: 0 });

  // scroll-spy: the section whose top is closest to (but above) the 35% line wins
  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * 0.35;
      let current = sections[0].id;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      // bottom of page → last section
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // move the marker to the active link
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const el = list.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!el) return;
    setMarker({ top: el.offsetTop, height: el.offsetHeight });
  }, [active, items]);

  return (
    <nav aria-label="Case study sections" className="relative pl-4">
      {/* rail */}
      <span aria-hidden className="absolute left-0 top-0 bottom-0 w-px bg-black/10" />
      {/* sliding marker */}
      <span
        aria-hidden
        className="absolute left-[-1px] w-[3px] rounded-full bg-accent transition-[top,height] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ top: marker.top, height: marker.height }}
      />
      <div ref={listRef} className="space-y-1">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <a
              key={item.id}
              data-id={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`block py-1.5 text-[15px] leading-[1.35] transition-colors duration-200 ${
                isActive ? "text-primary font-medium" : "text-secondary hover:text-primary"
              }`}
            >
              {item.title}
            </a>
          );
        })}
        <a
          href="#top"
          className="block py-1.5 mt-3 text-[15px] text-accent hover:text-accent/80 transition-colors duration-200"
        >
          Back to top
        </a>
      </div>
    </nav>
  );
}
