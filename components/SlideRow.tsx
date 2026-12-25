"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A row that slides from side to side: by finger, trackpad, arrow keys or the two buttons.
 * The buttons appear only when there is more to see than fits.
 */
export function SlideRow({ children, previous, next, label }: { children: React.ReactNode; previous: string; next: string; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState({ left: false, right: false });

  const measure = useCallback(() => {
    const r = row.current;
    if (r) setMore({ left: r.scrollLeft > 4, right: r.scrollLeft + r.clientWidth < r.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    const watch = new ResizeObserver(measure);
    if (row.current) watch.observe(row.current);
    return () => watch.disconnect();
  }, [measure]);

  const slide = (way: 1 | -1) => {
    const r = row.current;
    const item = r?.firstElementChild as HTMLElement | null;
    if (r && item) r.scrollBy({ left: way * (item.offsetWidth + parseFloat(getComputedStyle(r).columnGap || "0")), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const button = "flex h-12 w-12 items-center justify-center rounded-full border border-ink text-xl text-ink transition-colors enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30";

  return (
    <div className="mt-5 md:mt-12">
      <ul
        ref={row}
        onScroll={measure}
        tabIndex={more.left || more.right ? 0 : undefined}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 [scrollbar-width:none] sm:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      {(more.left || more.right) && (
        <div className="mt-4 flex gap-3 md:mt-7">
          <button type="button" className={button} onClick={() => slide(-1)} disabled={!more.left} aria-label={previous}>←</button>
          <button type="button" className={button} onClick={() => slide(1)} disabled={!more.right} aria-label={next}>→</button>
        </div>
      )}
    </div>
  );
}
