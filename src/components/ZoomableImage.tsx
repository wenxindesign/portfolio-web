"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface ZoomableImageProps {
  src: string;
  alt: string;
  /** intrinsic size, used for the inline aspect box */
  width: number;
  height: number;
  caption?: string;
  className?: string;
}

/**
 * Inline image with a magnifier affordance. Click → full-screen lightbox:
 * scroll / pinch to zoom around the cursor, drag to pan, double-click to toggle 1× / 2.5×,
 * Esc or backdrop to close. No external deps.
 */
export default function ZoomableImage({ src, alt, width, height, caption, className }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [fit, setFit] = useState(1); // scale that fits the image to the viewport
  const dragging = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const moved = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const computeFit = useCallback(() => {
    const pad = 48;
    const f = Math.min((window.innerWidth - pad * 2) / width, (window.innerHeight - pad * 2) / height, 1);
    setFit(f);
    setScale(f);
    setPos({ x: 0, y: 0 });
  }, [width, height]);

  // open / close side effects
  useEffect(() => {
    if (!open) return;
    computeFit();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", computeFit);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", computeFit);
    };
  }, [open, computeFit]);

  // wheel zoom around the cursor (non-passive so we can preventDefault)
  useEffect(() => {
    const el = stageRef.current;
    if (!open || !el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left - rect.width / 2;
      const cy = e.clientY - rect.top - rect.height / 2;
      setScale((s) => {
        const next = Math.min(Math.max(s * (e.deltaY < 0 ? 1.12 : 1 / 1.12), fit), fit * 6);
        const k = next / s;
        setPos((p) => ({ x: cx - (cx - p.x) * k, y: cy - (cy - p.y) * k }));
        return next;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open, fit]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    dragging.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const d = dragging.current;
    if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 4) moved.current = true;
    setPos({ x: d.px + (e.clientX - d.x), y: d.py + (e.clientY - d.y) });
  };
  const onPointerUp = () => (dragging.current = null);

  const toggleZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (moved.current) return; // it was a drag, not a click
    if (scale > fit * 1.05) {
      setScale(fit);
      setPos({ x: 0, y: 0 });
    } else {
      const el = stageRef.current;
      const target = Math.min(fit * 2.5, fit * 6);
      if (el) {
        const rect = el.getBoundingClientRect();
        const cx = e.clientX - rect.left - rect.width / 2;
        const cy = e.clientY - rect.top - rect.height / 2;
        const k = target / scale;
        setPos({ x: cx - (cx - pos.x) * k, y: cy - (cy - pos.y) * k });
      }
      setScale(target);
    }
  };

  const zoomPct = Math.round((scale / fit) * 100);

  return (
    <>
      <figure className={className}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${alt} in a zoomable view`}
          className="group relative block w-full rounded-xl overflow-hidden bg-white border border-black/5 shadow-sm cursor-zoom-in text-left"
          style={{ aspectRatio: `${width}/${height}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-contain" />
          {/* magnifier affordance */}
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 text-white text-[12px] font-medium px-3 py-1.5 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
            <MagnifierIcon />
            Click to zoom
          </span>
        </button>
        {caption && <figcaption className="mt-3 t-caption text-center">{caption}</figcaption>}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] bg-[#0B0B0F]/95 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          {/* toolbar */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full bg-white/10 text-white text-[12px] px-3 py-1.5 select-none" onClick={(e) => e.stopPropagation()}>
            <span className="font-mono tabular-nums">{zoomPct}%</span>
            <span className="opacity-50">·</span>
            <span className="opacity-70">Click to zoom in / out · Scroll to zoom · Drag to pan</span>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>

          {/* stage */}
          <div
            ref={stageRef}
            className="absolute inset-0 flex items-center justify-center overflow-hidden touch-none"
            style={{ cursor: scale > fit * 1.05 ? "zoom-out" : "zoom-in" }}
            onClick={(e) => {
              e.stopPropagation();
              if (moved.current) return;
              if ((e.target as HTMLElement).tagName === "IMG") toggleZoom(e);
              else setOpen(false);
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              draggable={false}
              className="select-none max-w-none rounded-md bg-white shadow-2xl"
              style={{
                width,
                height,
                transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
                transition: dragging.current ? "none" : "transform 120ms ease-out",
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}

function MagnifierIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
    </svg>
  );
}
