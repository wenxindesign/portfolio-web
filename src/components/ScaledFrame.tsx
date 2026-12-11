"use client";

import { useEffect, useRef, useState } from "react";

interface ScaledFrameProps {
  /** URL of a fixed-size HTML page (e.g. /hero-opus-light.html) */
  src: string;
  /** Native canvas size of that page */
  width: number;
  height: number;
  title?: string;
  className?: string;
  /** allow pointer events inside the frame (default: false, purely visual) */
  interactive?: boolean;
}

/**
 * Renders a fixed-size HTML page inside a responsive box by scaling the
 * iframe with CSS transform. The box keeps the page's aspect ratio, so the
 * layout height is always known (no postMessage height-sync involved).
 */
export default function ScaledFrame({ src, width, height, title, className, interactive = false }: ScaledFrameProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={boxRef}
      className={`relative w-full overflow-hidden ${className ?? ""}`}
      style={{ aspectRatio: `${width}/${height}` }}
    >
      <iframe
        src={src}
        title={title}
        scrolling="no"
        className={`absolute top-0 left-0 border-0 ${interactive ? "" : "pointer-events-none"}`}
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          visibility: scale ? "visible" : "hidden",
        }}
      />
    </div>
  );
}
