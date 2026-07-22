import { type RefObject, useEffect } from "react";

/**
 * Base UI の Tabs や画面遷移時の再マウントなど、Recharts のチャートが動的に
 * マウントされる場面では、SVG が ResponsiveContainer のリサイズ後も
 * fill="var(--color-x)" のペイントを取りこぼしたまま残ることがある。
 * 実サイズが確定するたびに強制リフローを挟んでスタイル解決を確定させ、
 * 確実に塗らせる。
 */
export function useChartRepaint(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const observer = new ResizeObserver(() => {
      void document.body.offsetHeight;
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);
}
