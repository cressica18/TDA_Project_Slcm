import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';

interface ShardSpec {
  id: string;
  clipPath: string;
  tx: string;
  ty: string;
  rot: string;
  sc: string;
  delay: string;
}

const SHARDS: ShardSpec[] = [
  {
    id: 's1',
    clipPath: 'polygon(0% 0%, 36% 0%, 24% 38%, 0% 28%)',
    tx: '-28px',
    ty: '-32px',
    rot: '-6deg',
    sc: '0.88',
    delay: '0ms',
  },
  {
    id: 's2',
    clipPath: 'polygon(36% 0%, 72% 0%, 58% 34%, 24% 38%)',
    tx: '8px',
    ty: '-42px',
    rot: '4deg',
    sc: '0.86',
    delay: '25ms',
  },
  {
    id: 's3',
    clipPath: 'polygon(72% 0%, 100% 0%, 100% 42%, 58% 34%)',
    tx: '34px',
    ty: '-24px',
    rot: '7deg',
    sc: '0.88',
    delay: '15ms',
  },
  {
    id: 's4',
    clipPath: 'polygon(0% 28%, 24% 38%, 38% 72%, 0% 78%)',
    tx: '-38px',
    ty: '12px',
    rot: '-5deg',
    sc: '0.85',
    delay: '35ms',
  },
  {
    id: 's5',
    clipPath: 'polygon(24% 38%, 58% 34%, 66% 68%, 38% 72%)',
    tx: '-6px',
    ty: '22px',
    rot: '3deg',
    sc: '0.82',
    delay: '45ms',
  },
  {
    id: 's6',
    clipPath: 'polygon(58% 34%, 100% 42%, 100% 80%, 66% 68%)',
    tx: '36px',
    ty: '18px',
    rot: '6deg',
    sc: '0.86',
    delay: '20ms',
  },
  {
    id: 's7',
    clipPath: 'polygon(0% 78%, 38% 72%, 52% 100%, 0% 100%)',
    tx: '-26px',
    ty: '38px',
    rot: '-4deg',
    sc: '0.87',
    delay: '30ms',
  },
  {
    id: 's8',
    clipPath: 'polygon(38% 72%, 66% 68%, 100% 80%, 100% 100%, 52% 100%)',
    tx: '24px',
    ty: '40px',
    rot: '5deg',
    sc: '0.87',
    delay: '40ms',
  },
];

function getRouteSection(pathname: string): string {
  if (pathname.startsWith('/chat')) return 'chat';
  if (pathname.startsWith('/admin')) return 'admin';
  if (pathname.startsWith('/login')) return 'login';
  return 'dashboard';
}

/**
 * Renders a brief non-blocking faceted glass-shatter transition when switching
 * between major portal sections (Dashboard <-> Policy Assistant <-> Admin).
 */
export function GlassShatterTransition() {
  const { pathname } = useLocation();
  const prevSectionRef = useRef<string>(getRouteSection(pathname));
  const [transitionKey, setTransitionKey] = useState<number>(0);

  useEffect(() => {
    const nextSection = getRouteSection(pathname);
    if (nextSection === prevSectionRef.current) {
      return;
    }
    prevSectionRef.current = nextSection;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setTransitionKey((k) => k + 1);
    });

    const timer = window.setTimeout(() => {
      setTransitionKey(0);
    }, 580);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  if (transitionKey === 0) {
    return null;
  }

  return (
    <div
      key={transitionKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {SHARDS.map((shard) => {
        const style = {
          clipPath: shard.clipPath,
          '--tx': shard.tx,
          '--ty': shard.ty,
          '--rot': shard.rot,
          '--sc': shard.sc,
          animationDelay: shard.delay,
        } as CSSProperties;

        return (
          <div
            key={shard.id}
            style={style}
            className="slcm-shatter-shard absolute inset-0 border border-white/60 bg-gradient-to-br from-white/55 via-[#faf9f6]/40 to-[#164e47]/10 backdrop-blur-[6px]"
          />
        );
      })}
    </div>
  );
}

