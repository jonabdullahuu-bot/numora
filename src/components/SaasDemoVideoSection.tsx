"use client";

import React, { useEffect, useRef, useState } from "react";

const VIDEO_CHAPTERS = [
  { time: 0, label: "0:00", title: "Unknown Texts & Catfish" },
  { time: 11, label: "0:11", title: "Linked Social Profiles" },
  { time: 18, label: "0:18", title: "Carrier & VoIP Forensics" },
  { time: 26, label: "0:26", title: "No Subscription Traps" },
];

export default function SaasDemoVideoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasSound, setHasSound] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  // Autoplay muted when scrolled into view; pause when scrolled out
  useEffect(() => {
    const el = sectionRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else if (!hasSound) {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasSound]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    let idx = 0;
    for (let i = VIDEO_CHAPTERS.length - 1; i >= 0; i--) {
      if (t >= VIDEO_CHAPTERS[i].time) {
        idx = i;
        break;
      }
    }
    setActiveChapter(idx);
  };

  const handleWatchWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    video.loop = false;
    setHasSound(true);
    video.play().catch(() => {});
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setHasSound(!nextMuted);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleJumpToChapter = (seconds: number, idx: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    video.muted = false;
    video.loop = false;
    setHasSound(true);
    setActiveChapter(idx);
    video.play().catch(() => {});
  };

  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "NumoraLookup Product Walkthrough — Reverse Phone & Social Media Lookup",
    description:
      "See how NumoraLookup uncovers publicly indexed social media profiles, detects Google Voice and TextNow VoIP burners, and scores scam risk across 190+ countries with one-time passes.",
    contentUrl: "https://numoralookup.com/videos/numora-demo.mp4",
    uploadDate: "2026-12-03",
    duration: "PT39S",
  };

  return (
    <section
      ref={sectionRef}
      aria-label="NumoraLookup Product Walkthrough"
      className="relative mt-16 sm:mt-20 space-y-6 z-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4d6fa9]/14 border border-[#8aa5d6]/25 text-[11px] font-mono uppercase tracking-[0.16em] text-[#9cb6e0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8aa5d6]" />
            <span>Product Walkthrough · 0:39</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
            See how NumoraLookup verifies any number in seconds.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Uncover linked social profiles, expose disposable VoIP burners, and review live carrier
            telemetry—without alerting the owner or getting trapped in a monthly subscription.
          </p>
        </div>

        <button
          type="button"
          onClick={handleWatchWithSound}
          className="self-start md:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-semibold text-zinc-100 transition cursor-pointer shrink-0"
        >
          <svg
            className="w-3.5 h-3.5 text-[#9cb6e0]"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5.14v14l11-7-11-7z" />
          </svg>
          <span>{hasSound ? "Replay With Sound" : "Watch With Sound"}</span>
        </button>
      </div>

      {/* Sleek Obsidian SaaS Showcase Frame */}
      <div className="rounded-3xl apple-card overflow-hidden border border-white/[0.1] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.92)]">
        {/* Minimal Window Chrome */}
        <div className="px-4 sm:px-5 py-3 bg-[#16181f] border-b border-white/[0.07] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[11px] text-zinc-400 hidden sm:inline">
              numoralookup.com / live-platform-demo
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[10px] font-mono uppercase tracking-wider text-[#b7cceb]">
              1080p HD
            </span>
            <button
              type="button"
              onClick={handleToggleMute}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-[11px] font-mono text-zinc-300 transition cursor-pointer"
            >
              {hasSound ? (
                <>
                  <svg className="w-3.5 h-3.5 text-[#8aa5d6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" />
                  </svg>
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M23 9l-6 6M17 9l6 6" />
                  </svg>
                  <span>Muted Preview</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 16:9 Video Stage */}
        <div className="relative aspect-video w-full bg-[#0c0e13] group">
          <video
            ref={videoRef}
            src="/videos/numora-demo.mp4"
            muted
            loop
            playsInline
            preload="metadata"
            controls={hasSound}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover"
          />

          {/* Floating Watch-With-Sound Glass Pill (visible during silent autoplay preview) */}
          {!hasSound && (
            <div className="pointer-events-none absolute inset-0 flex items-end sm:items-center justify-center p-4 sm:p-6 bg-gradient-to-t from-black/55 via-transparent to-transparent">
              <button
                type="button"
                onClick={handleWatchWithSound}
                className="pointer-events-auto inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#14161d]/85 hover:bg-[#1a1d27]/95 backdrop-blur-xl border border-[#8aa5d6]/40 text-white text-xs sm:text-sm font-semibold shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9)] transition-all duration-200 hover:scale-[1.03] cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#4d6fa9] flex items-center justify-center text-white shrink-0 shadow-inner">
                  <svg className="w-3.5 h-3.5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </span>
                <span className="text-left">
                  <span className="block leading-tight">Watch Demo With Sound</span>
                  <span className="block font-mono text-[10px] text-[#9cb6e0] font-normal mt-0.5">
                    0:39 · Full Feature Walkthrough
                  </span>
                </span>
              </button>
            </div>
          )}

          {/* Subtle status pill when playing with sound */}
          {hasSound && !isPlaying && (
            <button
              type="button"
              onClick={() => videoRef.current?.play().catch(() => {})}
              aria-label="Resume product walkthrough"
              className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#4d6fa9]/90 hover:bg-[#5c7cb0] text-white flex items-center justify-center shadow-2xl transition cursor-pointer"
            >
              <svg className="w-6 h-6 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </button>
          )}
        </div>

        {/* Interactive Chapter Selector Bar */}
        <div className="p-3 sm:p-4 bg-[#141519] border-t border-white/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-2">
          {VIDEO_CHAPTERS.map((chapter, idx) => {
            const isActive = activeChapter === idx;
            return (
              <button
                key={chapter.label}
                type="button"
                onClick={() => handleJumpToChapter(chapter.time, idx)}
                className={[
                  "text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer",
                  isActive
                    ? "bg-[#4d6fa9]/16 border-[#8aa5d6]/40 text-white"
                    : "bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.14]",
                ].join(" ")}
              >
                <span className="block font-mono text-[10px] text-[#8aa5d6]">
                  {chapter.label}
                </span>
                <span className="block text-xs font-semibold truncate mt-0.5">
                  {chapter.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
