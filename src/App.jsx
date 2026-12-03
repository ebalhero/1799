import React, { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "./config/siteConfig";
import { LilacCheckBadgeSvg } from "./components/DesignVectors";

const COUNTDOWN_STORAGE_KEY = "wedding_1799_portfolio_deadline_v1";
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000;

/**
 * Exact 13 WhatsApp Feedback layers from promo699.lxfilmpro.com (Slide 4)
 */
const SLIDE4_FEEDBACK_LAYERS = [
  {
    name: "s4_top1",
    src: "images/preweds/s4_top1.webp",
    top: "10.353%",
    left: "5.071%",
    width: "46.108%",
    delay: 50,
    direction: "left",
  },
  {
    name: "s4_top2",
    src: "images/preweds/s4_top2.webp",
    top: "13.855%",
    left: "42.571%",
    width: "51.297%",
    delay: 100,
    direction: "right",
  },
  {
    name: "s4_top3",
    src: "images/preweds/s4_top3.webp",
    top: "21.115%",
    left: "1.533%",
    width: "53.066%",
    delay: 140,
    direction: "left",
  },
  {
    name: "s4_top4",
    src: "images/preweds/s4_top4.webp",
    top: "22.725%",
    left: "39.741%",
    width: "56.368%",
    delay: 180,
    direction: "right",
  },
  {
    name: "s4_top5",
    src: "images/preweds/s4_top5.webp",
    top: "31.621%",
    left: "13.797%",
    width: "52.005%",
    delay: 220,
    direction: "up",
  },
  {
    name: "s4_grid1",
    src: "images/preweds/s4_grid1.webp",
    top: "60.532%",
    left: "2.005%",
    width: "30.425%",
    delay: 60,
    direction: "up",
  },
  {
    name: "s4_grid2",
    src: "images/preweds/s4_grid2.webp",
    top: "60.506%",
    left: "33.844%",
    width: "30.071%",
    delay: 100,
    direction: "up",
  },
  {
    name: "s4_grid3",
    src: "images/preweds/s4_grid3.webp",
    top: "60.506%",
    left: "65.330%",
    width: "30.307%",
    delay: 140,
    direction: "up",
  },
  {
    name: "s4_grid4",
    src: "images/preweds/s4_grid4.webp",
    top: "71.421%",
    left: "2.005%",
    width: "30.425%",
    delay: 80,
    direction: "up",
  },
  {
    name: "s4_grid5",
    src: "images/preweds/s4_grid5.webp",
    top: "71.421%",
    left: "33.844%",
    width: "30.071%",
    delay: 120,
    direction: "up",
  },
  {
    name: "s4_grid6",
    src: "images/preweds/s4_grid6.webp",
    top: "71.421%",
    left: "65.330%",
    width: "29.953%",
    delay: 160,
    direction: "up",
  },
  {
    name: "s4_bot1",
    src: "images/preweds/s4_bot1.webp",
    top: "80.598%",
    left: "14.387%",
    width: "39.387%",
    delay: 120,
    direction: "left",
  },
  {
    name: "s4_bot2",
    src: "images/preweds/s4_bot2.webp",
    top: "81.084%",
    left: "41.509%",
    width: "41.627%",
    delay: 180,
    direction: "right",
  },
];

/**
 * Lightweight IntersectionObserver scroll-reveal component
 */
function Reveal({
  children,
  className = "",
  style = {},
  delay = 0,
  direction = "up",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px 30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = {
    up: "translate3d(0, 18px, 0)",
    down: "translate3d(0, -18px, 0)",
    left: "translate3d(-18px, 0, 0)",
    right: "translate3d(18px, 0, 0)",
    scale: "scale(0.95)",
    none: "none",
  }[direction];

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : hiddenTransform,
        transition: `opacity 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

function RichTextLine({ segments }) {
  return (
    <>
      {segments.map((seg, i) => (
        <span key={i} className={seg.bold ? "font-bold" : "font-normal"}>
          {seg.text}
        </span>
      ))}
    </>
  );
}

function getOrCreateDeadline() {
  try {
    const saved = localStorage.getItem(COUNTDOWN_STORAGE_KEY);
    const now = Date.now();
    if (saved) {
      const ts = parseInt(saved, 10);
      if (!Number.isNaN(ts) && ts > now + 60 * 1000) {
        return ts;
      }
    }
    const next = now + THREE_DAYS_MS;
    localStorage.setItem(COUNTDOWN_STORAGE_KEY, String(next));
    return next;
  } catch {
    return Date.now() + THREE_DAYS_MS;
  }
}

function getRemainingParts(deadline) {
  const diff = Math.max(0, deadline - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.359 4.984L2 22l5.188-1.359c1.453.797 3.109 1.219 4.843 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.25.703-1.453 1.344-2.016 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.812-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.312.391-.453.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.312 2.375 1.469.297.156.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.391-.25.656-.156.266.094 1.688.797 1.984.938.297.141.484.219.562.344.078.125.078.719-.172 1.422z" />
    </svg>
  );
}

/**
 * Delicate Botanical Wedding Line-Art Sprig (Subtle Background Accent)
 */
function BotanicalSprigSvg({ className = "w-28 h-28" }) {
  return (
    <svg
      viewBox="0 0 140 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 168C36 128 54 88 108 18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M46 126C26 116 18 98 24 80C40 88 50 104 46 126Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M58 106C80 104 98 92 106 74C86 72 68 84 58 106Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M72 78C56 64 52 46 60 30C74 42 78 60 72 78Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M84 58C104 54 118 42 126 26C108 26 92 38 84 58Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="112" cy="14" r="3" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

/**
 * Romantic 4-Point Wedding Sparkle Accent
 */
function SparkleAccentSvg({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2C16.7 10.6 21.4 15.3 30 16C21.4 16.7 16.7 21.4 16 30C15.3 21.4 10.6 16.7 2 16C10.6 15.3 15.3 10.6 16 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Subtle Interlocking Wedding Rings Line-Art Accent
 */
function WeddingRingsSvg({ className = "w-20 h-12" }) {
  return (
    <svg
      viewBox="0 0 96 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="36" cy="30" r="19" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="30" r="19" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M36 6L39 11H33L36 6Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Romantic Tied Silk Wedding Ribbon Bow Line-Art
 */
function RibbonBowSvg({ className = "w-24 h-24" }) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M58 46C38 22 14 24 16 44C18 60 40 58 58 48Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M62 46C82 22 106 24 104 44C102 60 80 58 62 48Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="47" r="4.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M57 51C48 68 40 84 30 98"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M63 51C72 68 80 84 90 98"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal Vintage Super-8 / Cinema Camera Line-Art
 */
function VintageFilmCameraSvg({ className = "w-24 h-24" }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="38" cy="26" r="14" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="38" cy="26" r="4" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="70" cy="28" r="11" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="70" cy="28" r="3" stroke="currentColor" strokeWidth="1.1" />
      <rect
        x="24"
        y="40"
        width="56"
        height="34"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M80 48L102 40V74L80 66V48Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M44 74L38 92M58 74L64 92"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Wedding Invitation Envelope with Heart Wax Seal Line-Art
 */
function WaxSealEnvelopeSvg({ className = "w-24 h-20" }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="12"
        y="16"
        width="96"
        height="62"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M14 20L60 52L106 20"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="52" r="9" fill="#fffbf2" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M60 56C60 56 55.5 52.8 55.5 50.4C55.5 49.1 56.5 48.2 57.7 48.2C58.6 48.2 59.4 48.7 60 49.5C60.6 48.7 61.4 48.2 62.3 48.2C63.5 48.2 64.5 49.1 64.5 50.4C64.5 52.8 60 56 60 56Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Celebration Glasses (Clinking Flutes) Line-Art
 */
function ChampagneFlutesSvg({ className = "w-24 h-24" }) {
  return (
    <svg
      viewBox="0 0 110 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M36 22L48 56C50 62 45 68 39 67C33 66 29 60 30 53L36 22Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M39 67L30 100M21 98L39 103"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M74 22L62 56C60 62 65 68 71 67C77 66 81 60 80 53L74 22Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M71 67L80 100M89 98L71 103"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M55 10V18M47 13L50 18M63 13L60 18"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Lightweight Video Card (Exact promo699.lxfilmpro.com FastVideoCard Design)
 */
function FastVideoCard({ video, index, activeVideoId, onSelectVideo }) {
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);
  const isPlayingFull = activeVideoId === video.id;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: "220px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Reveal
      delay={index * 100}
      direction={index % 2 === 1 ? "right" : "left"}
      className="w-full"
    >
      <div
        ref={cardRef}
        className="group relative overflow-hidden rounded-[22px] border border-black bg-[#fffbf2] p-2.5 shadow-[0_6px_0_#1b1b1b]"
      >
        {/* Top Editorial Header Row */}
        <div className="mb-2 flex items-center justify-between px-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-black bg-[#e1cfe1] px-2.5 py-0.5 font-inter text-[11px] font-bold text-black">
              {video.number}
            </span>
            <div className="min-w-0 text-left">
              <h3 className="font-inter text-[14.5px] leading-tight font-bold tracking-[-0.015em] text-black truncate not-italic">
                {video.couple}
              </h3>
              <p className="font-inter text-[11px] leading-tight text-black/65 truncate">
                {video.styleTag}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-black/80 bg-white px-2.5 py-0.5 font-inter text-[10.5px] font-bold num-clean text-black">
            {isPlayingFull ? "PLAYING" : video.duration}
          </span>
        </div>

        {/* 16:9 Video Frame */}
        <div className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-black bg-[#1b1b1b]">
          {isPlayingFull ? (
            <video
              key="full-video"
              src={video.fullSrc}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : (
            <button
              type="button"
              onClick={() => onSelectVideo(video.id)}
              className="relative block h-full w-full cursor-pointer text-left focus:outline-none"
              aria-label={`Play ${video.couple}`}
            >
              {inView ? (
                <video
                  key="preview-loop"
                  src={video.previewSrc}
                  poster={video.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={video.poster}
                  alt={video.couple}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}

              {/* Subtle Cinematic Gradient Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

              {/* Top-left Live Preview Indicator */}
              <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full border border-white/40 bg-black/55 px-2.5 py-1 font-inter text-[10px] font-bold tracking-[0.04em] text-white backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e1cfe1]" />
                <span>PREVIEW • TAP TO PLAY</span>
              </div>

              {/* Center Play Button */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black bg-[#fffbf2]/95 text-black shadow-[0_4px_0_#1b1b1b] transition-colors group-hover:bg-[#e1cfe1]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-0.5 h-5 w-5"
                  >
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </div>
              </div>

              {/* Bottom Bar inside Video */}
              <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between text-white">
                <span className="font-inter text-[12px] font-bold drop-shadow-xs">
                  Watch Preview ({video.duration})
                </span>
                <span className="rounded-full border border-black bg-[#fffbf2] px-2.5 py-0.5 font-inter text-[10.5px] font-bold text-black">
                  Play HD
                </span>
              </div>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Pop-Out Promo Modal (Cream + Lilac + Editorial Black Style)
 */
function PromoModal({ isOpen, onClose, waUrl, timeLeft }) {
  if (!isOpen) return null;
  const { promoPopup } = siteConfig;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-[4px]"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop relative w-full max-w-[366px] overflow-hidden rounded-[32px] border border-black bg-[#fffbf2] px-5 pt-6 pb-5 text-center text-[#1b1b1b] shadow-[0_10px_0_#e1cfe1,0_24px_60px_rgba(0,0,0,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]">
          <div className="animate-shimmer-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-black bg-white text-[14px] font-bold text-black transition hover:bg-[#e1cfe1]"
        >
          ✕
        </button>

        <div className="relative inline-flex items-center gap-1.5 rounded-full border border-black bg-[#e1cfe1] px-3 py-1 text-[9.5px] font-bold tracking-[0.06em] text-black uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d42b3e] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d42b3e]" />
          </span>
          {promoPopup.topBadge}
        </div>

        <div className="relative mt-2.5">
          <h2 className="font-fraunces-italic text-[40px] leading-[0.95] font-light tracking-[-0.03em] text-[#1b1b1b]">
            we are still cooking.
          </h2>
          <p className="mt-1.5 font-inter text-[12px] font-bold tracking-[0.03em] text-black uppercase">
            {promoPopup.subHeadline}
          </p>
        </div>

        {/* Price Cut Box: RM 4,999 -> RM 1,799 */}
        <div className="relative mt-3.5 rounded-[22px] border border-black bg-white px-4 py-3.5">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="font-inter text-[12px] text-black/65">
              {promoPopup.normalPriceLabel}
            </span>
            <span className="relative inline-block font-inter text-[16px] font-bold text-black/45 num-clean whitespace-nowrap">
              {promoPopup.oldPrice}
              <span className="absolute inset-x-[-6%] top-1/2 h-[2px] -rotate-6 bg-[#d42b3e]" />
            </span>
            <span className="rounded-full border border-black bg-[#e1cfe1] px-2.5 py-0.5 font-inter text-[10.5px] font-bold text-black whitespace-nowrap">
              {promoPopup.saveBadge}
            </span>
          </div>

          <p className="mt-1 font-inter text-[12.5px] text-black">
            {promoPopup.nowOnlyLabel}
          </p>

          <div className="mt-0.5 flex justify-center">
            <span className="font-fraunces-italic text-[46px] leading-none font-normal tracking-[-0.03em] text-black num-clean whitespace-nowrap">
              {promoPopup.headline}
            </span>
          </div>
        </div>

        <div className="relative mt-3.5 space-y-2 text-left">
          {promoPopup.highlights.map((g, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 rounded-full border border-black bg-white px-3.5 py-2"
            >
              <LilacCheckBadgeSvg className="h-[24px] w-[24px] shrink-0" />
              <p className="font-inter text-[13px] leading-tight text-black">
                <span className="font-bold">{g.bold}</span>
                <span>{g.text}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="relative mt-3.5 grid grid-cols-4 gap-1.5">
          {[
            { v: timeLeft.days, l: "Days", hi: false },
            { v: timeLeft.hours, l: "Hours", hi: false },
            { v: timeLeft.minutes, l: "Mins", hi: false },
            { v: timeLeft.seconds, l: "Secs", hi: true },
          ].map((u, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center rounded-[14px] border border-black py-1.5 ${
                u.hi ? "bg-[#e1cfe1]" : "bg-white"
              }`}
            >
              <span className="font-inter text-[17px] leading-none font-bold text-black num-clean">
                {u.v}
              </span>
              <span className="mt-0.5 font-inter text-[9.5px] text-black/75">
                {u.l}
              </span>
            </div>
          ))}
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-pill-shadow group relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-black bg-[#1b1b1b] py-3.5 font-inter text-[14.5px] font-bold text-white transition hover:bg-black active:translate-y-0.5"
        >
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
            <span className="animate-shimmer-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </span>
          <WhatsAppIcon className="relative h-5 w-5 text-[#25D366]" />
          <span className="relative">{promoPopup.buttonText}</span>
        </a>

        <button
          type="button"
          onClick={onClose}
          className="relative mt-2.5 inline-block font-inter text-[12px] text-black/65 underline underline-offset-4 transition hover:text-black"
        >
          {promoPopup.dismissText}
        </button>
      </div>
    </div>
  );
}

/**
 * Exact Urgency & Promo Section (RM 4,999 -> RM 1,799)
 */
function UrgencyOfferSection({ waUrl, timeLeft }) {
  const { urgencySection } = siteConfig;

  const countdownBoxes = [
    {
      value: timeLeft.days,
      label: urgencySection.countdownUnits.days,
      highlight: false,
    },
    {
      value: timeLeft.hours,
      label: urgencySection.countdownUnits.hours,
      highlight: false,
    },
    {
      value: timeLeft.minutes,
      label: urgencySection.countdownUnits.minutes,
      highlight: false,
    },
    {
      value: timeLeft.seconds,
      label: urgencySection.countdownUnits.seconds,
      highlight: true,
    },
  ];

  return (
    <section
      id="offer"
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#faf7f0]/80 to-white px-[6.5%] pt-[42px] pb-[44px] text-[#1b1b1b]"
    >
      <Reveal delay={0} className="flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#e1cfe1]/75 px-3.5 py-1 font-inter text-[10.5px] font-bold tracking-[0.08em] text-black uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d42b3e] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d42b3e]" />
          </span>
          {urgencySection.topBadge}
        </span>
      </Reveal>

      <Reveal delay={70} className="mt-4 text-center">
        <h2 className="font-fraunces-italic text-[46px] sm:text-[50px] leading-[0.9] font-light tracking-[-0.03em] text-[#1b1b1b]">
          {urgencySection.headingLine1}
          <br />
          {urgencySection.headingLine2}
        </h2>
      </Reveal>

      {/* Price Cut Card: RM 4,999 -> RM 1,799 */}
      <Reveal delay={140} direction="scale" className="mt-5">
        <div className="relative overflow-hidden rounded-[28px] border border-black bg-[#fffbf2] px-5 py-5 text-center shadow-[0_6px_0_#e1cfe1,0_10px_24px_rgba(0,0,0,0.05)]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
            <div className="animate-shimmer-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
          </div>

          <div className="relative flex items-center justify-center gap-2 flex-wrap">
            <span className="font-inter text-[13px] font-normal text-black/65">
              {urgencySection.normalPriceLabel}
            </span>
            <span className="relative inline-block font-inter text-[19px] font-bold tracking-[-0.02em] text-black/45 num-clean whitespace-nowrap">
              {urgencySection.oldPrice}
              <span className="absolute inset-x-[-6%] top-1/2 h-[2px] -rotate-6 bg-[#d42b3e]" />
            </span>
            <span className="rounded-full border border-black bg-[#e1cfe1] px-2.5 py-0.5 font-inter text-[11px] font-bold tracking-[-0.01em] text-black whitespace-nowrap">
              {urgencySection.saveBadge}
            </span>
          </div>

          <p className="relative mt-2.5 font-inter text-[14.5px] leading-none font-normal tracking-[-0.01em] text-black">
            {urgencySection.nowOnlyLabel}
          </p>

          <div className="relative mt-1.5 flex justify-center">
            <span className="font-fraunces-italic text-[56px] leading-none font-normal tracking-[-0.03em] text-black num-clean whitespace-nowrap">
              {urgencySection.price}
            </span>
          </div>
        </div>
      </Reveal>

      <Reveal delay={190}>
        <p className="mt-6 text-center font-inter text-[14px] font-normal tracking-[-0.01em] text-black">
          {urgencySection.freeGiftsSubtitle}
        </p>
      </Reveal>

      <div className="mt-3.5 flex flex-col gap-3">
        {urgencySection.freeGifts.map((gift, idx) => (
          <Reveal
            key={idx}
            delay={220 + idx * 90}
            direction={gift.align === "right" ? "right" : "left"}
            className={`flex w-[88%] items-center gap-3.5 rounded-full border border-black bg-[#fffbf2] px-4 py-3 ${
              gift.align === "right" ? "self-end" : "self-start"
            }`}
          >
            <LilacCheckBadgeSvg className="h-[32px] w-[32px] shrink-0" />
            <div className="text-left font-inter text-[14.5px] leading-[1.2] tracking-[-0.01em] text-black">
              <p>
                <RichTextLine segments={gift.line1} />
              </p>
              <p>
                <RichTextLine segments={gift.line2} />
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Live 4-Box Countdown Timer */}
      <Reveal delay={300} className="mt-7 text-center">
        <p className="font-inter text-[12px] font-bold tracking-[0.06em] text-black uppercase">
          {urgencySection.countdownLabel}
        </p>

        <div className="mt-2.5 grid grid-cols-4 gap-2.5">
          {countdownBoxes.map((box, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center rounded-[20px] border border-black py-3 ${
                box.highlight
                  ? "bg-[#e1cfe1] shadow-[0_4px_14px_rgba(225,207,225,0.65)]"
                  : "bg-[#fffbf2]"
              }`}
            >
              <span
                key={box.highlight ? box.value : undefined}
                className={`font-inter text-[24px] leading-none font-bold tracking-[-0.03em] text-black num-clean ${
                  box.highlight ? "animate-sec-tick" : ""
                }`}
              >
                {box.value}
              </span>
              <span className="mt-1 font-inter text-[10.5px] font-normal tracking-[0.02em] text-black/80">
                {box.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Primary WhatsApp Now CTA Button */}
      <Reveal delay={360} className="mt-7 flex flex-col items-center">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-pill-shadow group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-black bg-[#1b1b1b] py-4 font-inter text-[16px] font-bold tracking-[-0.01em] text-white transition-all hover:bg-black active:translate-y-0.5"
        >
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
            <span className="animate-shimmer-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </span>
          <WhatsAppIcon className="relative h-5 w-5 text-[#25D366]" />
          <span className="relative">{urgencySection.ctaButtonText}</span>
        </a>
        <p className="mt-3 text-center font-inter text-[12px] font-normal text-black/70">
          {urgencySection.ctaSubtext}
        </p>
      </Reveal>
    </section>
  );
}

export default function App() {
  const {
    hero,
    videoSection,
    secondHookVideo,
    affordableSection,
    timelineSection,
    faqs,
  } = siteConfig;
  const waUrl = getWhatsAppUrl();

  const [showModal, setShowModal] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [deadline, setDeadline] = useState(() => getOrCreateDeadline());
  const [timeLeft, setTimeLeft] = useState(() => getRemainingParts(deadline));

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      if (now >= deadline) {
        const next = getOrCreateDeadline();
        setDeadline(next);
        setTimeLeft(getRemainingParts(next));
      } else {
        setTimeLeft(getRemainingParts(deadline));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  return (
    <div className="min-h-screen w-full bg-white text-[#1b1b1b] selection:bg-[#1b1b1b] selection:text-white">
      {/* Pop-Out Promo Modal */}
      <PromoModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        waUrl={waUrl}
        timeLeft={timeLeft}
      />

      {/* Bottom-Right Lilac Trigger Pill (Static, No Floating Animation) */}
      {!showModal && (
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="fixed right-3.5 bottom-4 z-40 flex items-center gap-2 rounded-full border border-black bg-[#e1cfe1] px-3.5 py-2 font-inter text-[12px] font-bold text-black shadow-[0_4px_0_#1b1b1b,0_8px_20px_rgba(0,0,0,0.18)] transition hover:bg-[#fffbf2]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d42b3e] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d42b3e]" />
          </span>
          <span className="num-clean">Portfolio RM 1,799</span>
        </button>
      )}

      {/* Mobile-First 430px Editorial Canvas */}
      <main
        className="mx-auto w-full max-w-[430px] overflow-hidden bg-white shadow-[0_0_50px_rgba(0,0,0,0.06)] pb-16"
        style={{ containerType: "inline-size" }}
      >
        {/* =====================================================================
            SECTION 1: HERO — "we are still cooking." + 2 BUTTONS + WHATSAPP CTA
           ===================================================================== */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#fffbf2] via-white to-white px-[6%] pt-7 pb-6 text-center">
          {/* Subtle Wedding & Cinema Line-Art Background Elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#e1cfe1]/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-28 -left-14 h-40 w-40 rounded-full bg-[#fff3dc]/70 blur-3xl"
          />
          <RibbonBowSvg className="pointer-events-none absolute top-3 -left-4 w-24 h-24 text-[#1b1b1b]/[0.12] -rotate-12" />
          <BotanicalSprigSvg className="pointer-events-none absolute top-14 -right-6 w-28 h-36 text-[#1b1b1b]/[0.1] scale-x-[-1] rotate-12" />
          <WeddingRingsSvg className="pointer-events-none absolute top-44 -left-3 w-20 h-12 text-[#1b1b1b]/[0.12] -rotate-6" />
          <SparkleAccentSvg className="pointer-events-none absolute top-24 left-8 w-5 h-5 text-[#1b1b1b]/20" />
          <SparkleAccentSvg className="pointer-events-none absolute top-44 right-8 w-4 h-4 text-[#1b1b1b]/20" />

          {/* Original lxFILMS Logo */}
          <div className="relative mb-4 flex justify-center select-none">
            <img
              src="images/my/logo_exclusive_lxfilms_dark.webp"
              alt="exclusive by lxFILMS"
              className="h-[22px] w-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* Big Fraunces Italic Hero Heading: "we are still cooking." */}
          <h1
            className="animate-soft-fade-up mt-3 font-fraunces-italic text-[52px] leading-[0.9] font-light tracking-[-0.03em] text-[#1b1b1b]"
            style={{ animationDelay: "40ms" }}
          >
            {hero.headlineLine1}
            <br />
            {hero.headlineLine2}
          </h1>

          {/* "Only," + Huge RM 1,799 + NP RM 4,999 */}
          <div
            className="animate-soft-fade-up mt-4"
            style={{ animationDelay: "120ms" }}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="font-inter text-[15px] leading-none text-black">
                {hero.onlyLabel}
              </span>
              <span className="relative inline-block font-inter text-[13.5px] font-bold text-black/45 num-clean whitespace-nowrap">
                {hero.normalPrice}
                <span className="absolute inset-x-[-4%] top-1/2 h-[1.5px] -rotate-6 bg-[#d42b3e]" />
              </span>
            </div>
            <div className="mt-1 flex items-center justify-center">
              <span className="font-fraunces-italic text-[62px] leading-[0.95] font-normal tracking-[-0.035em] text-black num-clean whitespace-nowrap">
                {hero.price}
              </span>
            </div>
          </div>

          {/* 3 Stacked Crisp Body Lines (Inter) */}
          <div
            className="animate-soft-fade-up mt-3.5 space-y-1 font-inter text-[14px] leading-[1.35] tracking-[-0.01em] text-black/85"
            style={{ animationDelay: "160ms" }}
          >
            {hero.details.map((line, idx) => (
              <p key={idx} className={idx === 0 ? "font-semibold text-black" : ""}>
                {line}
              </p>
            ))}
          </div>

          {/* 2 Top Spec Buttons + Bottom WhatsApp CTA (Clean, No Arch Box) */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            <div className="flex-1 rounded-2xl border border-black bg-[#fffbf2] px-3 py-2.5 text-center shadow-[0_3px_0_#1b1b1b]">
              <p className="font-inter text-[9.5px] font-bold tracking-[0.1em] text-black/55 uppercase">
                CREW
              </p>
              <p className="font-fraunces-italic text-[16px] leading-tight text-black">
                1 Senior + 1 Assist
              </p>
            </div>
            <div className="flex-1 rounded-2xl border border-black bg-[#e1cfe1] px-3 py-2.5 text-center shadow-[0_3px_0_#1b1b1b]">
              <p className="font-inter text-[9.5px] font-bold tracking-[0.1em] text-black/65 uppercase">
                COVERAGE
              </p>
              <p className="font-fraunces-italic text-[16px] leading-tight text-black">
                6 Jam Penuh
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black bg-[#1b1b1b] px-5 py-2.5 font-inter text-[12.5px] font-bold text-white shadow-[0_4px_0_#e1cfe1] transition hover:bg-black active:translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>Tempah Slot Portfolio RM 1,799</span>
            </a>
          </div>
        </section>

        {/* Full-Bleed Borderless Hook Video Directly Below Hero CTA */}
        <div className="w-full overflow-hidden bg-black">
          <video
            src={hero.hookVideo.src}
            poster={hero.hookVideo.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="block w-full aspect-[4/5] object-cover"
          />
        </div>

        {/* =====================================================================
            SECTION 2: MULTIPLE VIDEO GALLERY (5 LIGHTWEIGHT DUMMY PREVIEWS)
           ===================================================================== */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#fffbf2]/65 to-white px-[6%] pt-10 pb-8">
          {/* Subtle Cinema & Wedding Background Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 -right-12 h-48 w-48 rounded-full bg-[#e1cfe1]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-24 -left-12 h-48 w-48 rounded-full bg-[#e1cfe1]/25 blur-3xl"
          />
          <VintageFilmCameraSvg className="pointer-events-none absolute top-6 -right-3 w-24 h-20 text-[#1b1b1b]/[0.12] rotate-6" />
          <RibbonBowSvg className="pointer-events-none absolute top-12 -left-5 w-20 h-20 text-[#1b1b1b]/[0.1] -rotate-12" />
          <SparkleAccentSvg className="pointer-events-none absolute top-14 left-12 w-4 h-4 text-[#1b1b1b]/20" />

          <Reveal className="relative text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#e1cfe1]/75 px-3.5 py-1 font-inter text-[10px] font-bold tracking-[0.08em] text-black uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d42b3e]" />
              {videoSection.badge}
            </span>
            <h2 className="mt-3.5 font-fraunces-italic text-[44px] leading-[0.9] font-light tracking-[-0.03em] text-[#1b1b1b]">
              {videoSection.headingLine1}
              <br />
              {videoSection.headingLine2}
            </h2>
            <p className="mt-2.5 font-inter text-[13px] text-black/70">
              {videoSection.subtitle}
            </p>
          </Reveal>

          <div className="relative mt-6 flex flex-col gap-5">
            {videoSection.videos.map((video, idx) => (
              <FastVideoCard
                key={video.id}
                video={video}
                index={idx}
                activeVideoId={activeVideoId}
                onSelectVideo={(id) => setActiveVideoId(id)}
              />
            ))}
          </div>
        </section>

        {/* =====================================================================
            FULL-BLEED HOOK VIDEO #2 (CLEAN, NO CAPTION OVERLAY)
           ===================================================================== */}
        <div className="relative w-full overflow-hidden bg-black">
          <video
            src={secondHookVideo.src}
            poster={secondHookVideo.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="block w-full aspect-[4/5] object-cover"
          />
        </div>

        {/* =====================================================================
            SECTION 3: AFFORDABLE WITHOUT LESS — ALTERNATING STAGGERED PILLS
           ===================================================================== */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#faf6ef]/70 to-white px-[6%] pt-10 pb-8">
          {/* Subtle Wedding Rings, Wax Envelope & Celebration Flutes Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 -left-12 h-44 w-44 rounded-full bg-[#e1cfe1]/30 blur-3xl"
          />
          <WeddingRingsSvg className="pointer-events-none absolute top-5 right-4 w-20 h-12 text-[#1b1b1b]/[0.14] rotate-6" />
          <ChampagneFlutesSvg className="pointer-events-none absolute bottom-4 -left-4 w-24 h-28 text-[#1b1b1b]/[0.11] -rotate-6" />
          <WaxSealEnvelopeSvg className="pointer-events-none absolute bottom-20 -right-5 w-24 h-20 text-[#1b1b1b]/[0.1] rotate-12" />

          <Reveal className="relative text-center">
            <h2 className="font-fraunces-italic text-[46px] leading-[0.9] font-light tracking-[-0.03em] text-[#1b1b1b]">
              {affordableSection.headingLine1}
              <br />
              {affordableSection.headingLine2}
            </h2>
            <p className="mt-3 font-inter text-[13.5px] text-black/70">
              {affordableSection.subtitle}
            </p>
          </Reveal>

          <div className="mt-6 flex flex-col gap-3">
            {affordableSection.pills.map((pill, idx) => (
              <Reveal
                key={idx}
                delay={60 + idx * 70}
                direction={pill.align === "right" ? "right" : "left"}
                className={`flex w-[88%] items-center gap-3.5 rounded-full border border-black bg-[#fffbf2] px-4 py-3 shadow-[0_3px_0_#e1cfe1] ${
                  pill.align === "right" ? "self-end" : "self-start"
                }`}
              >
                <LilacCheckBadgeSvg className="h-[34px] w-[34px] shrink-0" />
                <div className="text-left font-inter text-[14.5px] leading-[1.2] tracking-[-0.01em] text-black">
                  <p>
                    <RichTextLine segments={pill.line1} />
                  </p>
                  <p>
                    <RichTextLine segments={pill.line2} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: HOW WE DELIVER? — EDITORIAL VERTICAL TIMELINE
           ===================================================================== */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#fffbf2]/60 to-white px-[6%] pt-10 pb-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 -right-12 h-44 w-44 rounded-full bg-[#e1cfe1]/30 blur-3xl"
          />
          <WaxSealEnvelopeSvg className="pointer-events-none absolute top-4 -right-4 w-24 h-20 text-[#1b1b1b]/[0.12] -rotate-12" />
          <RibbonBowSvg className="pointer-events-none absolute bottom-6 -left-5 w-22 h-22 text-[#1b1b1b]/[0.1] rotate-12" />
          <SparkleAccentSvg className="pointer-events-none absolute top-14 left-6 w-5 h-5 text-[#1b1b1b]/20" />

          <Reveal className="relative text-center">
            <h2 className="font-fraunces-italic text-[44px] leading-[0.92] font-light tracking-[-0.03em] text-[#1b1b1b]">
              {timelineSection.headingLine1}
              <br />
              {timelineSection.headingLine2}
            </h2>
          </Reveal>

          <div className="relative mx-auto mt-7 max-w-[330px]">
            <div
              aria-hidden="true"
              className="absolute top-5 bottom-5 left-[19px] w-[1.5px] bg-black"
            />

            <div className="space-y-4">
              {timelineSection.steps.map((item, idx) => (
                <Reveal
                  key={item.step}
                  delay={60 + idx * 70}
                  direction="up"
                  className="relative flex items-center gap-4"
                >
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black font-fraunces-italic text-[15px] font-medium text-black num-clean ${
                      idx % 2 === 1 ? "bg-[#e1cfe1]" : "bg-[#fffbf2]"
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="flex-1 rounded-2xl border border-black bg-[#fffbf2] px-4 py-2.5 text-left">
                    <p className="font-inter text-[14px] font-bold leading-tight text-black">
                      {item.line1}
                    </p>
                    <p className="mt-0.5 font-inter text-[13px] leading-snug text-black/75">
                      {item.line2}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: FEEDBACK & TESTIMONI + MORE FEEDBACK! (EXACT promo699 SLIDE 4)
           ===================================================================== */}
        <section className="relative w-full overflow-hidden">
          <img
            src="images/preweds/s4_bg.webp"
            alt="Feedback & Testimoni"
            className="block h-auto w-full select-none"
            loading="lazy"
          />

          {SLIDE4_FEEDBACK_LAYERS.map((card) => (
            <Reveal
              key={card.name}
              delay={card.delay}
              direction={card.direction}
              className="absolute"
              style={{ top: card.top, left: card.left, width: card.width }}
            >
              <img
                src={card.src}
                alt={card.name}
                className="block h-auto w-full select-none"
                loading="lazy"
              />
            </Reveal>
          ))}
        </section>

        {/* =====================================================================
            SECTION 6: URGENCY & LIMITED TIME OFFER (RM 4,999 -> RM 1,799)
           ===================================================================== */}
        <UrgencyOfferSection waUrl={waUrl} timeLeft={timeLeft} />

        {/* =====================================================================
            SECTION 7: QUICK FAQ ACCORDION (CREAM + 1PX BLACK BORDER)
           ===================================================================== */}
        <section className="w-full px-[6%] pt-4 pb-8">
          <Reveal className="text-center">
            <h2 className="font-fraunces-italic text-[38px] leading-[0.95] font-light tracking-[-0.025em] text-[#1b1b1b]">
              soalan lazim
            </h2>
          </Reveal>

          <div className="mt-5 overflow-hidden rounded-[24px] border border-black bg-[#fffbf2] divide-y divide-black/15">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="px-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 py-4 text-left focus:outline-none"
                  >
                    <span className="font-inter text-[13.5px] font-semibold leading-snug text-[#1b1b1b]">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black transition-colors ${
                        isOpen ? "bg-[#e1cfe1]" : "bg-white"
                      }`}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-black transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-4"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="font-inter text-[13px] leading-[1.6] text-black/75 pr-2">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            FOOTER — ORIGINAL lxFILMS LOGO
           ===================================================================== */}
        <footer className="px-[6%] pt-4 pb-6 text-center">
          <div className="flex justify-center select-none">
            <img
              src="images/my/logo_exclusive_lxfilms_dark.webp"
              alt="exclusive by lxFILMS"
              className="h-[24px] w-auto object-contain mix-blend-multiply"
              loading="lazy"
            />
          </div>
          <p className="mt-2 font-inter text-[11.5px] text-black/55">
            {siteConfig.brand.tagline}
          </p>
        </footer>
      </main>
    </div>
  );
}
