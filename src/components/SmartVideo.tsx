import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldDeferVideoPlayback(): boolean {
  if (typeof window === "undefined") return true;
  if (prefersReducedMotion()) return true;
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const conn = nav.connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === "slow-2g" || conn.effectiveType === "2g";
}

interface SmartVideoProps {
  src: string;
  poster: string;
  className?: string;
  priority?: "hero" | "lazy";
  rootMargin?: string;
}

export function SmartVideo({
  src,
  poster,
  className = "absolute inset-0 w-full h-full object-cover",
  priority = "lazy",
  rootMargin = "250px",
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(priority === "hero");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Decide when to attach src so videos never contend with initial page paint
  useEffect(() => {
    if (shouldDeferVideoPlayback()) return;

    if (priority === "hero") {
      let cancelled = false;
      let idleId: number | undefined;
      let timerId: number | undefined;

      const schedule = () => {
        if (cancelled) return;
        const win = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          cancelIdleCallback?: (id: number) => void;
        };
        if (typeof win.requestIdleCallback === "function") {
          idleId = win.requestIdleCallback(() => setShouldLoad(true), { timeout: 1200 });
        } else {
          timerId = window.setTimeout(() => setShouldLoad(true), 200);
        }
      };

      if (document.readyState === "complete") {
        schedule();
      } else {
        window.addEventListener("load", schedule, { once: true });
      }

      return () => {
        cancelled = true;
        window.removeEventListener("load", schedule);
        const win = window as Window & {
          cancelIdleCallback?: (id: number) => void;
        };
        if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
          win.cancelIdleCallback(idleId);
        }
        if (timerId !== undefined) {
          window.clearTimeout(timerId);
        }
      };
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setShouldLoad(true);
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, rootMargin]);

  // Also pause hero video once scrolled out of view to save CPU/GPU/bandwidth
  useEffect(() => {
    if (priority !== "hero") return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority]);

  // Play when visible & loaded; pause when scrolled away
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || hasError) return;

    if (isVisible) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay may be blocked in low-power modes; poster remains visible
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  }, [shouldLoad, isVisible, hasError]);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        loading={priority === "hero" ? "eager" : "lazy"}
        fetchPriority={priority === "hero" ? "high" : "auto"}
        decoding="async"
        className={cn(
          className,
          "transition-[opacity,transform] duration-500",
          isPlaying && "opacity-0"
        )}
      />
      <video
        ref={videoRef}
        src={shouldLoad && !hasError ? src : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setIsPlaying(true)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
        className={cn(
          "absolute inset-0",
          className,
          "transition-[opacity,transform] duration-500",
          (!isPlaying || hasError) && "opacity-0"
        )}
      />
    </div>
  );
}
