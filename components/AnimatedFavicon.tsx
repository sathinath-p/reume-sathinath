"use client";

import { useEffect } from "react";

export default function AnimatedFavicon() {
  useEffect(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const links = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel*="icon"]'),
    );
    if (links.length === 0) {
      const link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
      links.push(link);
    }

    let angle = 0;
    let timer: ReturnType<typeof setInterval> | null = null;

    const drawRoundedRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
    ) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, size, size);

      // Dark architectural rounded badge
      drawRoundedRect(3, 3, size - 6, size - 6, 15);
      ctx.fillStyle = "#11131C";
      ctx.fill();

      // Subtle base rim
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(27, 48, 216, 0.35)";
      ctx.stroke();

      // Rotating cobalt-to-bright-blue orbital highlight arc along perimeter
      ctx.save();
      ctx.clip();
      const gx = size / 2 + Math.cos(angle) * 28;
      const gy = size / 2 + Math.sin(angle) * 28;
      const grad = ctx.createRadialGradient(gx, gy, 2, gx, gy, 34);
      grad.addColorStop(0, "#60A5FA");
      grad.addColorStop(0.45, "#1B30D8");
      grad.addColorStop(1, "rgba(27, 48, 216, 0)");

      drawRoundedRect(3, 3, size - 6, size - 6, 15);
      ctx.lineWidth = 5;
      ctx.strokeStyle = grad;
      ctx.stroke();
      ctx.restore();

      // Crisp SP monogram
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 27px Inter, system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SP", size / 2 - 1, size / 2 + 2);

      // Subtle breathing cobalt accent dot
      const pulse = 0.72 + Math.sin(angle * 2) * 0.28;
      ctx.beginPath();
      ctx.arc(50, 14, 3.6 * (0.9 + pulse * 0.18), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96, 165, 250, ${pulse.toFixed(2)})`;
      ctx.fill();

      const dataUrl = canvas.toDataURL("image/png");
      for (const l of links) {
        l.type = "image/png";
        l.href = dataUrl;
      }

      angle = (angle + 0.14) % (Math.PI * 2);
    };

    const start = () => {
      if (timer !== null) return;
      renderFrame();
      timer = setInterval(() => {
        if (!document.hidden) renderFrame();
      }, 180);
    };

    const stop = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
