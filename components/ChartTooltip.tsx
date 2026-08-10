"use client";

import { useEffect } from "react";

/**
 * One shared hover tooltip for every chart on the page.
 * Charts opt in by putting data-label / data-value on a mark.
 */
export default function ChartTooltip() {
  useEffect(() => {
    const tip = document.createElement("div");
    tip.className = "viz-tip";
    document.body.appendChild(tip);

    const move = (e: PointerEvent) => {
      tip.style.left = `${Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8)}px`;
      tip.style.top = `${e.clientY - tip.offsetHeight - 12}px`;
    };

    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-value]");
      if (!el) return;
      tip.textContent = `${el.getAttribute("data-label")}  ·  ${el.getAttribute("data-value")}`;
      tip.classList.add("on");
      move(e);
    };

    const track = (e: PointerEvent) => {
      if ((e.target as Element | null)?.closest?.("[data-value]")) move(e);
      else tip.classList.remove("on");
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointermove", track);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointermove", track);
      tip.remove();
    };
  }, []);

  return null;
}
