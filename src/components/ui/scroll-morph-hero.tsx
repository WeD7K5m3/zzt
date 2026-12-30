"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroImages } from "@/data/works";

export type AnimationPhase = "scatter" | "line" | "circle" | "bottom-strip";

interface FlipCardProps {
  src: string;
  index: number;
  target: {
    x: number;
    y: number;
    rotation: number;
    scale: number;
    opacity: number;
  };
}

const IMG_WIDTH = 64;
const IMG_HEIGHT = 90;

function FlipCard({ src, index, target }: FlipCardProps) {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={{
        x: { type: "spring", stiffness: 90, damping: 20 },
        y: { type: "spring", stiffness: 90, damping: 20 },
        rotate: { type: "spring", stiffness: 90, damping: 20 },
        scale: { type: "spring", stiffness: 90, damping: 20 },
        opacity: { duration: 0.6, ease: "easeOut" },
      }}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
        marginLeft: -IMG_WIDTH / 2,
        marginTop: -IMG_HEIGHT / 2,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="group cursor-pointer"
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.7, type: "spring", stiffness: 240, damping: 22 }}
      >
        <div
          className="absolute inset-0 h-full w-full overflow-hidden rounded-[9px] bg-ink/5 shadow-[0_10px_30px_-12px_rgba(18,18,15,0.45)] ring-1 ring-ink/5"
          style={{ backfaceVisibility: "hidden" }}
        >
          <img
            src={src}
            alt={`Portfolio image ${String(index + 1).padStart(2, "0")}`}
            loading={index < 8 ? "eager" : "lazy"}
            draggable={false}
            className="photo-grade h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
        </div>

        <div
          className="absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-[9px] bg-ink p-2.5 text-paper"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-[7px] uppercase tracking-[0.18em] text-paper/50">
            {String(index + 1).padStart(2, "0")} / 20
          </span>
          <div>
            <p className="text-[8px] uppercase tracking-[0.14em] text-paper/50">Archive</p>
            <p className="text-[11px] font-medium leading-tight">张子腾</p>
          </div>
          <ArrowUpRight className="size-3 text-paper/70" />
        </div>
      </motion.div>
    </motion.div>
  );
}

const TOTAL_IMAGES = 20;
const MAX_SCROLL = 3000;
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);
const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;

export default function ScrollMorphHero({ images = heroImages }: { images?: string[] }) {
  const initialScroll = useMemo(() => {
    if (typeof window === "undefined") return 0;
    const value = Number(new URLSearchParams(window.location.search).get("scroll"));
    return Number.isFinite(value) ? clamp(value, 0, MAX_SCROLL) : 0;
  }, []);

  const [introPhase, setIntroPhase] = useState<AnimationPhase>(
    initialScroll > 0 ? "circle" : "scatter",
  );
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const update = () =>
      setContainerSize({
        width: element.offsetWidth,
        height: element.offsetHeight,
      });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const virtualScroll = useMotionValue(initialScroll);
  const scrollRef = useRef(initialScroll);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (event: WheelEvent) => {
      const next = clamp(scrollRef.current + event.deltaY, 0, MAX_SCROLL);
      const atTop = scrollRef.current <= 0 && event.deltaY < 0;
      const atEnd = scrollRef.current >= MAX_SCROLL && event.deltaY > 0;
      // Let the page continue scrolling once the sequence has finished.
      if (atTop || atEnd) return;
      event.preventDefault();
      scrollRef.current = next;
      virtualScroll.set(next);
    };

    let touchStartY = 0;
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0].clientY;
    };
    const handleTouchMove = (event: TouchEvent) => {
      const touchY = event.touches[0].clientY;
      const deltaY = touchStartY - touchY;
      touchStartY = touchY;
      const next = clamp(scrollRef.current + deltaY, 0, MAX_SCROLL);
      const atTop = scrollRef.current <= 0 && deltaY < 0;
      const atEnd = scrollRef.current >= MAX_SCROLL && deltaY > 0;
      if (atTop || atEnd) return;
      if (event.cancelable) event.preventDefault();
      scrollRef.current = next;
      virtualScroll.set(next);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [virtualScroll]);

  const morphProgress = useTransform(virtualScroll, [0, 600], [0, 1]);
  const smoothMorph = useSpring(morphProgress, { stiffness: 40, damping: 20 });

  const scrollRotate = useTransform(virtualScroll, [600, 3000], [0, 360]);
  const smoothScrollRotate = useSpring(scrollRotate, { stiffness: 40, damping: 20 });

  const mouseX = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const relativeX = event.clientX - rect.left;
      const normalizedX = (relativeX / rect.width) * 2 - 1;
      mouseX.set(normalizedX * 70);
    };
    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX]);

  useEffect(() => {
    if (initialScroll > 0) return;
    const timer1 = setTimeout(() => setIntroPhase("line"), 500);
    const timer2 = setTimeout(() => setIntroPhase("circle"), 2500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [initialScroll]);

  const scatterPositions = useMemo(
    () =>
      Array.from({ length: TOTAL_IMAGES }, () => ({
        x: (Math.random() - 0.5) * 1500,
        y: (Math.random() - 0.5) * 1000,
        rotation: (Math.random() - 0.5) * 180,
        scale: 0.6,
        opacity: 0,
      })),
    [],
  );

  const [morphValue, setMorphValue] = useState(initialScroll > 600 ? 1 : 0);
  const [rotateValue, setRotateValue] = useState(
    initialScroll > 600 ? ((initialScroll - 600) / 2400) * 360 : 0,
  );
  const [parallaxValue, setParallaxValue] = useState(0);

  useEffect(() => {
    const unsubscribeMorph = smoothMorph.on("change", setMorphValue);
    const unsubscribeRotate = smoothScrollRotate.on("change", setRotateValue);
    const unsubscribeParallax = smoothMouseX.on("change", setParallaxValue);
    return () => {
      unsubscribeMorph();
      unsubscribeRotate();
      unsubscribeParallax();
    };
  }, [smoothMorph, smoothScrollRotate, smoothMouseX]);

  const contentOpacity = useTransform(smoothMorph, [0.82, 1], [0, 1]);
  const contentY = useTransform(smoothMorph, [0.82, 1], [18, 0]);
  const cueOpacity = useTransform(smoothMorph, [0, 0.3], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-[#F7F6F2]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#FDFCF9_0%,#F7F6F2_45%,#F1EFE8_100%)]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative flex h-full w-full flex-col items-center justify-center">
        {/* Intro copy */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={
              introPhase === "circle" && morphValue < 0.5
                ? { opacity: 1 - morphValue * 2, y: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-7 flex items-center gap-2 text-[10px] uppercase tracking-label text-muted">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              张子腾 · Portfolio 2024—2026
            </div>
            <h1 className="max-w-[330px] font-serif-cn text-[32px] leading-[1.12] tracking-[-0.04em] text-ink md:max-w-[640px] md:text-[66px]">
              把想法，
              <br />
              变成被看见的
              <span className="italic text-copper">画面。</span>
            </h1>
            <p className="mt-7 max-w-[270px] text-[12px] leading-relaxed text-muted md:max-w-[360px] md:text-sm">
              艺术与科技 · 2028 届。跨绘画、摄影、平面、产品与生成式影像。
            </p>
          </motion.div>
        </div>

        {/* Arc copy */}
        <div className="pointer-events-none absolute inset-x-0 top-[44%] z-10 -translate-y-1/2 px-6 text-center md:top-[44%]">
          <motion.div style={{ opacity: contentOpacity, y: contentY }}>
            <p className="mb-5 text-[10px] uppercase tracking-label text-muted">
              Selected works / 2024—2026
            </p>
            <h2 className="mx-auto max-w-[680px] font-serif-cn text-[36px] leading-[1.08] tracking-[-0.045em] text-ink md:text-[62px]">
              在艺术与技术之间，
              <br />
              寻找<span className="italic text-copper">下一帧。</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[430px] text-[13px] leading-relaxed text-muted md:text-sm">
              从一盏灯、一副护目镜，到一座尚未发生的城。每一个项目，都是一次对感知的重新编辑。
            </p>
            <a
              href="#work"
              className="pointer-events-auto mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink backdrop-blur transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              打开作品档案
              <ArrowUpRight className="size-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Card field */}
        <div className="relative flex h-full w-full items-center justify-center">
          {images.slice(0, TOTAL_IMAGES).map((src, index) => {
            let target = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

            if (introPhase === "scatter") {
              target = scatterPositions[index];
            } else if (introPhase === "line") {
              const lineSpacing = 70;
              const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
              target = {
                x: index * lineSpacing - lineTotalWidth / 2,
                y: 0,
                rotation: 0,
                scale: 0.9,
                opacity: 1,
              };
            } else {
              const mobile = containerSize.width < 768;
              const circleRadiusX = mobile
                ? containerSize.width * 0.51
                : Math.min(containerSize.width * 0.28, containerSize.height * 0.62);
              const circleRadiusY = mobile
                ? containerSize.width * 0.51
                : Math.min(containerSize.height * 0.34, 345);
              const circleScale = mobile ? 0.62 : 1;
              const circleAngle = (index / TOTAL_IMAGES) * 360;
              const circleRad = (circleAngle * Math.PI) / 180;
              const circlePos = {
                x: Math.cos(circleRad) * circleRadiusX,
                y: Math.sin(circleRad) * circleRadiusY,
                rotation: circleAngle + 90,
              };

              const scrollProgress = clamp(rotateValue / 360, 0, 1);
              const fanWidth = containerSize.width * (mobile ? 2.3 : 1.12);
              const apexY = containerSize.height * (mobile ? 0.8 : 0.76) - containerSize.height / 2;
              const fanDrop = containerSize.height * (mobile ? 0.13 : 0.2);
              const drift = scrollProgress * 0.05;
              const fanT = index / (TOTAL_IMAGES - 1) - 0.5 + drift;
              const spread = Math.abs(fanT) * 2;

              const arcPos = {
                x: fanT * fanWidth + parallaxValue,
                y: apexY + Math.pow(spread, 1.7) * fanDrop,
                rotation: fanT * 2 * (mobile ? 15 : 18),
                scale: mobile ? 0.9 : 1.33,
              };

              target = {
                x: lerp(circlePos.x, arcPos.x, morphValue),
                y: lerp(circlePos.y, arcPos.y, morphValue),
                rotation: lerp(circlePos.rotation, arcPos.rotation, morphValue),
                scale: lerp(circleScale, arcPos.scale, morphValue),
                opacity: 1,
              };
            }

            return <FlipCard key={index} src={src} index={index} target={target} />;
          })}
        </div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center"
        >
          <div className="flex flex-col items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-muted">
            Scroll to explore
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="size-3.5" />
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
