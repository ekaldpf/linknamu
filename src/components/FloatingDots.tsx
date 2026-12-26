import type { CSSProperties } from "react";

const DOT_COUNT = 30;

// 서버와 브라우저의 결과가 같도록 Math.random() 대신 순번으로 값을 정합니다.
const dots = Array.from({ length: DOT_COUNT }, (_, i) => ({
  left: (i * 61.8 + 7) % 100,
  top: ((i + 0.5) * 100) / DOT_COUNT,
  size: 4 + ((i * 7) % 5) * 1.5,
  opacity: 0.35 + ((i * 3) % 5) * 0.08,
  x: (i % 2 ? -1 : 1) * (30 + ((i * 17) % 50)),
  y: (i % 3 ? -1 : 1) * (30 + ((i * 23) % 50)),
  duration: 20 + ((i * 5) % 11),
}));

export function FloatingDots() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {dots.map((dot, i) => (
        <span
          key={i}
          className="floating-dot absolute rounded-full bg-dot"
          style={
            {
              left: `${dot.left.toFixed(1)}%`,
              top: `${dot.top.toFixed(1)}%`,
              width: dot.size,
              height: dot.size,
              opacity: dot.opacity.toFixed(2),
              "--duration": `${dot.duration}s`,
              animationDelay: `-${i}s`,
              "--dx": `${dot.x}px`,
              "--dy": `${dot.y}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
