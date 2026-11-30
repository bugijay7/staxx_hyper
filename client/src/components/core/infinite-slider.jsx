import { useEffect, useRef, useState } from "react";

export function InfiniteSlider({
  children,
  gap = 24,
  speed = 45,
  speedOnHover = 20,
  direction = "horizontal",
  reverse = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const stateRef = useRef({
    offset: 0,
    currentSpeed: speed,
    targetSpeed: speed,
  });

  useEffect(() => {
    stateRef.current.targetSpeed =
      isHovered && speedOnHover !== undefined ? speedOnHover : speed;
  }, [isHovered, speed, speedOnHover]);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const s = stateRef.current;
      // Smoothly ease between normal speed and hover speed
      s.currentSpeed += (s.targetSpeed - s.currentSpeed) * Math.min(1, dt * 6);

      const track = trackRef.current;
      if (track) {
        const isHorizontal = direction === "horizontal";
        const halfSize = isHorizontal
          ? (track.scrollWidth + gap) / 2
          : (track.scrollHeight + gap) / 2;

        if (halfSize > 0) {
          const dir = reverse ? -1 : 1;
          s.offset = (s.offset + dir * s.currentSpeed * dt) % halfSize;
          if (s.offset < 0) s.offset += halfSize;

          track.style.transform = isHorizontal
            ? `translate3d(-${s.offset}px, 0, 0)`
            : `translate3d(0, -${s.offset}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [direction, reverse, gap]);

  const isHorizontal = direction === "horizontal";

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`overflow-hidden ${className}`}
    >
      <div
        ref={trackRef}
        className={`flex w-max will-change-transform ${
          isHorizontal ? "flex-row" : "flex-col"
        }`}
        style={{ gap: `${gap}px` }}
      >
        <div
          className={`flex shrink-0 ${isHorizontal ? "flex-row" : "flex-col"}`}
          style={{ gap: `${gap}px` }}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className={`flex shrink-0 ${isHorizontal ? "flex-row" : "flex-col"}`}
          style={{ gap: `${gap}px` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}