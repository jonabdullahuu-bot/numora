"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Globe2 } from "@/components/NumoraIcons";

type IconKey =
  | "linkedin"
  | "instagram"
  | "facebook"
  | "x"
  | "tiktok"
  | "youtube"
  | "github"
  | "reddit"
  | "pinterest"
  | "medium"
  | "quora"
  | "tumblr";

type SignalNode = {
  name: string;
  status: string;
  icon: IconKey;
  color: string;
};

type BaseAnchor = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isLeft: boolean;
};

const SLOT_POOLS: SignalNode[][] = [
  [
    { name: "LinkedIn", status: "Profile Matched", icon: "linkedin", color: "#2b6cb0" },
    { name: "GitHub", status: "Profile Indexed", icon: "github", color: "#2a2f3a" },
  ],
  [
    { name: "Instagram", status: "Account Found", icon: "instagram", color: "#a83a6d" },
    { name: "Reddit", status: "Username Found", icon: "reddit", color: "#c25027" },
  ],
  [
    { name: "Facebook", status: "Public Account", icon: "facebook", color: "#3861a8" },
    { name: "Pinterest", status: "Public Profile", icon: "pinterest", color: "#a62e39" },
  ],
  [
    { name: "X / Twitter", status: "Handle Indexed", icon: "x", color: "#23262f" },
    { name: "Medium", status: "Author Profile", icon: "medium", color: "#2a2e38" },
  ],
  [
    { name: "TikTok", status: "Creator Profile", icon: "tiktok", color: "#222630" },
    { name: "Quora", status: "Public Account", icon: "quora", color: "#992b2b" },
  ],
  [
    { name: "YouTube", status: "Channel Linked", icon: "youtube", color: "#b3302c" },
    { name: "Tumblr", status: "Blog Indexed", icon: "tumblr", color: "#36465d" },
  ],
];

const TRACE_META = [
  { delay: "0s", stroke: "#5c7cb0" },
  { delay: "1.1s", stroke: "#7a95c4" },
  { delay: "2.2s", stroke: "#5c7cb0" },
  { delay: "0.55s", stroke: "#5c7cb0" },
  { delay: "1.65s", stroke: "#7a95c4" },
  { delay: "2.75s", stroke: "#5c7cb0" },
];

// Gentle, independent orbital panning parameters for each card
const PAN_MOTION = [
  { ax: 9, ay: 7, sx: 0.52, sy: 0.41, px: 0.0, py: 0.6 },
  { ax: 10, ay: 6, sx: 0.44, sy: 0.56, px: 1.9, py: 2.4 },
  { ax: 8, ay: 7, sx: 0.58, sy: 0.46, px: 3.7, py: 1.1 },
  { ax: 9, ay: 7, sx: 0.48, sy: 0.53, px: 1.2, py: 3.5 },
  { ax: 10, ay: 6, sx: 0.55, sy: 0.43, px: 4.4, py: 0.8 },
  { ax: 8, ay: 7, sx: 0.46, sy: 0.51, px: 2.6, py: 4.2 },
];

const NODE_STYLES: React.CSSProperties[] = [
  { position: "absolute", left: "1.5%", top: "18%", transform: "translate3d(0px, -50%, 0)", width: "196px" },
  { position: "absolute", left: "0.5%", top: "51%", transform: "translate3d(0px, -50%, 0)", width: "196px" },
  { position: "absolute", left: "1.5%", top: "84%", transform: "translate3d(0px, -50%, 0)", width: "196px" },
  { position: "absolute", right: "1.5%", top: "18%", transform: "translate3d(0px, -50%, 0)", width: "196px" },
  { position: "absolute", right: "0.5%", top: "51%", transform: "translate3d(0px, -50%, 0)", width: "196px" },
  { position: "absolute", right: "1.5%", top: "84%", transform: "translate3d(0px, -50%, 0)", width: "196px" },
];

function renderNodeIcon(key: IconKey) {
  const cls = "w-4 h-4 text-white";
  switch (key) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.48 3 14.32 3C11.88 3 10.22 4.49 10.22 7.22V9.6H7.46V12.8H10.22V21H13.5Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-white" aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M16.6 5.82C15.9 5.02 15.5 3.98 15.5 2.85H12.4V15.25C12.4 16.66 11.26 17.8 9.85 17.8C8.44 17.8 7.3 16.66 7.3 15.25C7.3 13.84 8.44 12.7 9.85 12.7C10.12 12.7 10.38 12.74 10.62 12.82V9.66C10.37 9.62 10.11 9.6 9.85 9.6C6.73 9.6 4.2 12.13 4.2 15.25C4.2 18.37 6.73 20.9 9.85 20.9C12.97 20.9 15.5 18.37 15.5 15.25V9.02C16.72 9.9 18.21 10.42 19.82 10.42V7.35C18.55 7.35 17.4 6.76 16.6 5.82Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.24C2 16.76 4.87 20.59 8.84 21.95C9.34 22.04 9.52 21.73 9.52 21.46C9.52 21.22 9.51 20.41 9.51 19.56C7 20.03 6.35 18.93 6.15 18.36C6.04 18.07 5.55 17.18 5.12 16.94C4.77 16.75 4.27 16.28 5.11 16.27C5.9 16.26 6.46 17.01 6.65 17.32C7.55 18.87 8.99 18.43 9.56 18.17C9.65 17.5 9.91 17.05 10.2 16.79C7.98 16.53 5.66 15.65 5.66 11.74C5.66 10.63 6.05 9.71 6.69 8.99C6.59 8.73 6.24 7.67 6.79 6.25C6.79 6.25 7.63 5.98 9.54 7.3C10.34 7.07 11.19 6.96 12.04 6.96C12.89 6.96 13.74 7.07 14.54 7.3C16.45 5.97 17.29 6.25 17.29 6.25C17.84 7.67 17.49 8.73 17.39 8.99C18.03 9.71 18.42 10.62 18.42 11.74C18.42 15.66 16.09 16.53 13.87 16.79C14.23 17.11 14.55 17.73 14.55 18.69C14.55 20.07 14.54 21.17 14.54 21.46C14.54 21.73 14.72 22.05 15.23 21.95C19.19 20.59 22.05 16.76 22.05 12.24C22.05 6.58 17.55 2 12 2Z" />
        </svg>
      );
    case "reddit":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <circle cx="12" cy="14" r="5.8" />
          <circle cx="9.8" cy="13.5" r="1" fill="#141519" />
          <circle cx="14.2" cy="13.5" r="1" fill="#141519" />
          <path d="M12 8.2L13.5 4.5L17 5.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="17.8" cy="5.4" r="1.2" />
          <circle cx="6.2" cy="12.4" r="1.4" />
          <circle cx="17.8" cy="12.4" r="1.4" />
        </svg>
      );
    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12.2 3C7.2 3 4.5 6.3 4.5 9.9C4.5 11.6 5.4 13.7 6.9 14.4C7.1 14.5 7.3 14.4 7.4 14.2L7.8 12.5C7.9 12.3 7.8 12.2 7.7 12C7.2 11.4 6.9 10.6 6.9 9.7C6.9 7.2 8.8 5.2 11.9 5.2C14.6 5.2 16.3 6.9 16.3 9.4C16.3 12.4 14.8 14.6 12.8 14.6C11.7 14.6 10.9 13.7 11.1 12.6C11.4 11.3 12 9.9 12 9C12 8.2 11.5 7.5 10.6 7.5C9.5 7.5 8.6 8.6 8.6 10.1C8.6 11 8.9 11.7 8.9 11.7L7.6 17.1C7.3 18.4 7.5 20.1 7.6 20.4C7.6 20.5 7.8 20.6 7.9 20.4C8 20.2 9.3 18.6 9.8 17L10.4 14.7C10.9 15.5 12 16.2 13.2 16.2C16.8 16.2 19.3 13 19.3 9.1C19.3 5.5 16.2 3 12.2 3Z" />
        </svg>
      );
    case "medium":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <circle cx="6.5" cy="12" r="4.2" />
          <ellipse cx="14.2" cy="12" rx="2.2" ry="4" />
          <ellipse cx="19.1" cy="12" rx="1" ry="3.6" />
        </svg>
      );
    case "quora":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={cls} aria-hidden="true">
          <circle cx="11.5" cy="11.5" r="6" />
          <path d="M15.2 15.2L19.5 19.5" />
        </svg>
      );
    case "tumblr":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M14.6 19.8C11.5 19.8 9.4 18.2 9.4 14.8V10.1H7.2V7.6C9.5 6.8 10.6 4.8 10.8 3H13.3V7.2H16.3V10.1H13.3V14.4C13.3 15.7 14 16.2 15.1 16.2C15.5 16.2 16 16.1 16.4 15.9L17.2 18.7C16.5 19.4 15.5 19.8 14.6 19.8Z" />
        </svg>
      );
  }
}

export default function HeroSignalConstellation({ children }: { children: React.ReactNode }) {
  const [slotIndex, setSlotIndex] = useState<number[]>([0, 0, 0, 0, 0, 0]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const pulsePathRefs = useRef<(SVGPathElement | null)[]>([]);
  const startDotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const endDotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const baseAnchorsRef = useRef<(BaseAnchor | null)[]>([null, null, null, null, null, null]);
  const liveOffsetRef = useRef<{ dx: number; dy: number }[]>(
    Array.from({ length: 6 }, () => ({ dx: 0, dy: 0 }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const target = Math.floor(Math.random() * 6);
      setSlotIndex((prev) => prev.map((val, idx) => (idx === target ? (val + 1) % 2 : val)));
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measureBase = () => {
      const cRect = container.getBoundingClientRect();
      if (cRect.width < 100 || cRect.height < 100) return;

      if (svgRef.current) {
        svgRef.current.setAttribute("viewBox", `0 0 ${cRect.width.toFixed(1)} ${cRect.height.toFixed(1)}`);
      }

      const submitBtn = container.querySelector('button[type="submit"]') as HTMLElement | null;
      const telInput = container.querySelector('input[type="tel"]') as HTMLElement | null;
      const anchorEl = submitBtn || telInput;
      const searchBox =
        (anchorEl?.closest(".backdrop-blur-md") as HTMLElement | null) ||
        (anchorEl?.closest(".rounded-2xl") as HTMLElement | null) ||
        (container.querySelector("form") as HTMLElement | null);

      const sRect = searchBox?.getBoundingClientRect();
      const btnRect = submitBtn?.getBoundingClientRect();

      const targetLeft = sRect ? sRect.left - cRect.left : cRect.width * 0.32;
      const targetRight = sRect ? sRect.right - cRect.left : cRect.width * 0.68;

      const targetMidY =
        sRect && sRect.height <= 110
          ? sRect.top - cRect.top + sRect.height / 2
          : btnRect
            ? btnRect.top - cRect.top + btnRect.height / 2
            : sRect
              ? sRect.top - cRect.top + 34
              : cRect.height * 0.62;

      const spread = sRect && sRect.height <= 110 ? Math.min(13, Math.max(9, (sRect.height - 28) / 3)) : 11;

      for (let i = 0; i < 6; i++) {
        const el = nodeRefs.current[i];
        if (!el) {
          baseAnchorsRef.current[i] = null;
          continue;
        }
        const nRect = el.getBoundingClientRect();
        if (nRect.width === 0 || nRect.height === 0) {
          baseAnchorsRef.current[i] = null;
          continue;
        }

        const isLeft = i < 3;
        const rowSlot = isLeft ? i - 1 : i - 4;
        const off = liveOffsetRef.current[i];

        const baseX1 = (isLeft ? nRect.right - cRect.left : nRect.left - cRect.left) - off.dx;
        const baseY1 = nRect.top - cRect.top + nRect.height / 2 - off.dy;

        baseAnchorsRef.current[i] = {
          x1: baseX1,
          y1: baseY1,
          x2: isLeft ? targetLeft : targetRight,
          y2: targetMidY + rowSlot * spread,
          isLeft,
        };
      }
    };

    const drawFrame = (nowMs: number) => {
      const t = reducedMotion ? 0 : nowMs / 1000;

      for (let i = 0; i < 6; i++) {
        const base = baseAnchorsRef.current[i];
        const nodeEl = nodeRefs.current[i];
        if (!base || !nodeEl) continue;

        const cfg = PAN_MOTION[i];
        const dx = reducedMotion ? 0 : Math.sin(t * cfg.sx + cfg.px) * cfg.ax;
        const dy = reducedMotion ? 0 : Math.cos(t * cfg.sy + cfg.py) * cfg.ay;

        liveOffsetRef.current[i] = { dx, dy };
        nodeEl.style.transform = `translate3d(${dx.toFixed(2)}px, calc(-50% + ${dy.toFixed(2)}px), 0)`;

        const x1 = base.x1 + dx;
        const y1 = base.y1 + dy;
        const x2 = base.x2;
        const y2 = base.y2;

        const curve = Math.max(46, Math.abs(x2 - x1) * 0.52);
        const cx1 = base.isLeft ? x1 + curve : x1 - curve;
        const cx2 = base.isLeft ? x2 - curve : x2 + curve;

        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

        bgPathRefs.current[i]?.setAttribute("d", d);
        pulsePathRefs.current[i]?.setAttribute("d", d);

        const sDot = startDotRefs.current[i];
        if (sDot) {
          sDot.setAttribute("cx", x1.toFixed(1));
          sDot.setAttribute("cy", y1.toFixed(1));
          sDot.setAttribute("opacity", "0.9");
        }

        const eDot = endDotRefs.current[i];
        if (eDot) {
          eDot.setAttribute("cx", x2.toFixed(1));
          eDot.setAttribute("cy", y2.toFixed(1));
          eDot.setAttribute("opacity", "0.75");
        }
      }
    };

    let rafId = 0;
    const tick = (now: number) => {
      drawFrame(now);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    measureBase();
    rafId = requestAnimationFrame(tick);

    const onResize = () => {
      measureBase();
      if (reducedMotion) drawFrame(0);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(container);
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onResize).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full xl:-mx-16 xl:w-[calc(100%+8rem)] pt-10 pb-10 sm:pt-12 sm:pb-12 z-40"
      style={{ position: "relative", minHeight: "430px" }}
    >
      <svg
        ref={svgRef}
        fill="none"
        className="pointer-events-none hidden xl:block absolute inset-0 w-full h-full z-0"
      >
        {TRACE_META.map((trace, idx) => (
          <g key={idx}>
            <path
              ref={(el) => {
                bgPathRefs.current[idx] = el;
              }}
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.1"
            />
            <path
              ref={(el) => {
                pulsePathRefs.current[idx] = el;
              }}
              pathLength={320}
              stroke={trace.stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              className="animate-trace-pulse"
              style={{ animationDelay: trace.delay }}
            />
            <circle
              ref={(el) => {
                startDotRefs.current[idx] = el;
              }}
              r="2.6"
              fill={trace.stroke}
              opacity="0"
            />
            <circle
              ref={(el) => {
                endDotRefs.current[idx] = el;
              }}
              r="2.3"
              fill={trace.stroke}
              opacity="0"
            />
          </g>
        ))}
      </svg>

      {SLOT_POOLS.map((pool, i) => {
        const node = pool[slotIndex[i]];
        return (
          <div
            key={i}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
            style={{ ...NODE_STYLES[i], zIndex: 15, willChange: "transform" }}
            className="hidden xl:flex items-center px-3.5 py-2.5 rounded-2xl apple-card"
          >
            <div key={node.name} className="flex items-center gap-2.5 w-full min-w-0 animate-node-pop">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/15"
                style={{ backgroundColor: node.color }}
              >
                {renderNodeIcon(node.icon)}
              </div>
              <div className="leading-tight min-w-0">
                <div className="text-xs font-semibold text-white truncate">{node.name}</div>
                <div className="flex items-center gap-1 text-[10px] mt-0.5 whitespace-nowrap">
                  <CheckCircle2 className="w-3 h-3 text-[#8aa5d6] shrink-0" />
                  <span className="text-zinc-400 truncate">{node.status}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="relative z-40 max-w-3xl mx-auto text-center px-2 sm:px-4">
        <div className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs text-zinc-300 mb-6">
          <span className="w-4 h-4 rounded-full bg-[#4d6fa9]/30 border border-[#8aa5d6]/35 flex items-center justify-center">
            <Globe2 className="w-2.5 h-2.5 text-[#9cb6e0]" />
          </span>
          <span className="font-medium text-white">190+ countries</span>
          <span className="text-zinc-400">· Public social media & profile lookup</span>
        </div>

        {children}
      </div>
    </div>
  );
}
