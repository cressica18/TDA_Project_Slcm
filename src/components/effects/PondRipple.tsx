import type { RippleInstance } from './usePondRipple';

export function PondRippleOverlay({
  ripples,
  onDone,
  tone = 'accent',
}: {
  ripples: RippleInstance[];
  onDone: (id: number) => void;
  tone?: 'light' | 'accent';
}) {
  if (ripples.length === 0) return null;

  const ringBorder =
    tone === 'light'
      ? 'border-white/55 bg-white/15'
      : 'border-accent/35 bg-accent/10';
  const outerBorder =
    tone === 'light' ? 'border-white/30' : 'border-accent/20';

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {ripples.map((ripple) => (
        <span key={ripple.id}>
          <span
            onAnimationEnd={() => onDone(ripple.id)}
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
            className={`slcm-pond-ripple-ring absolute rounded-full border ${ringBorder}`}
          />
          <span
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
            className={`slcm-pond-ripple-ring-outer absolute rounded-full border ${outerBorder}`}
          />
        </span>
      ))}
    </span>
  );
}
