import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';

interface ShardSpec {
  id: string;
  clipPath: string;
  tx: string;
  ty: string;
  tz: string;
  rx: string;
  ry: string;
  rz: string;
  rot: string;
  sc: string;
  delay: string;
  tint: string;
}

const SHARDS: ShardSpec[] = [
  {
    id: 's1',
    clipPath: 'polygon(0% 0%, 26% 0%, 19% 31%, 0% 24%)',
    tx: '-110px',
    ty: '-95px',
    tz: '160px',
    rx: '0.7',
    ry: '-0.8',
    rz: '0.4',
    rot: '-28deg',
    sc: '0.82',
    delay: '0ms',
    tint: 'from-white/85 via-[#eaf3f1]/60 to-[#164e47]/15',
  },
  {
    id: 's2',
    clipPath: 'polygon(26% 0%, 54% 0%, 44% 26%, 19% 31%)',
    tx: '-25px',
    ty: '-120px',
    tz: '210px',
    rx: '0.9',
    ry: '0.2',
    rz: '-0.3',
    rot: '18deg',
    sc: '0.8',
    delay: '18ms',
    tint: 'from-[#faf9f6]/90 via-white/75 to-[#164e47]/10',
  },
  {
    id: 's3',
    clipPath: 'polygon(54% 0%, 82% 0%, 69% 29%, 44% 26%)',
    tx: '45px',
    ty: '-115px',
    tz: '190px',
    rx: '0.8',
    ry: '0.6',
    rz: '0.3',
    rot: '24deg',
    sc: '0.8',
    delay: '12ms',
    tint: 'from-white/80 via-[#fbf3e4]/55 to-[#164e47]/12',
  },
  {
    id: 's4',
    clipPath: 'polygon(82% 0%, 100% 0%, 100% 34%, 69% 29%)',
    tx: '120px',
    ty: '-85px',
    tz: '150px',
    rx: '-0.6',
    ry: '0.9',
    rz: '0.4',
    rot: '31deg',
    sc: '0.84',
    delay: '26ms',
    tint: 'from-white/85 via-[#eaf3f1]/65 to-[#875510]/15',
  },
  {
    id: 's5',
    clipPath: 'polygon(0% 24%, 19% 31%, 28% 58%, 0% 64%)',
    tx: '-135px',
    ty: '-10px',
    tz: '140px',
    rx: '0.3',
    ry: '-0.9',
    rz: '-0.5',
    rot: '-22deg',
    sc: '0.82',
    delay: '32ms',
    tint: 'from-[#f4f2ec]/90 via-white/70 to-[#164e47]/14',
  },
  {
    id: 's6',
    clipPath: 'polygon(19% 31%, 44% 26%, 50% 52%, 28% 58%)',
    tx: '-48px',
    ty: '-24px',
    tz: '260px',
    rx: '0.8',
    ry: '-0.4',
    rz: '0.2',
    rot: '-19deg',
    sc: '0.72',
    delay: '8ms',
    tint: 'from-white/90 via-[#eaf3f1]/70 to-[#164e47]/18',
  },
  {
    id: 's7',
    clipPath: 'polygon(44% 26%, 69% 29%, 74% 55%, 50% 52%)',
    tx: '52px',
    ty: '-18px',
    tz: '270px',
    rx: '-0.7',
    ry: '0.5',
    rz: '0.3',
    rot: '21deg',
    sc: '0.72',
    delay: '4ms',
    tint: 'from-[#faf9f6]/90 via-[#fbf3e4]/65 to-[#164e47]/15',
  },
  {
    id: 's8',
    clipPath: 'polygon(69% 29%, 100% 34%, 100% 66%, 74% 55%)',
    tx: '140px',
    ty: '12px',
    tz: '150px',
    rx: '-0.4',
    ry: '0.9',
    rz: '0.4',
    rot: '26deg',
    sc: '0.82',
    delay: '22ms',
    tint: 'from-white/85 via-[#eaf3f1]/55 to-[#164e47]/16',
  },
  {
    id: 's9',
    clipPath: 'polygon(0% 64%, 28% 58%, 22% 86%, 0% 100%)',
    tx: '-120px',
    ty: '95px',
    tz: '140px',
    rx: '-0.8',
    ry: '-0.5',
    rz: '-0.4',
    rot: '-29deg',
    sc: '0.83',
    delay: '36ms',
    tint: 'from-white/80 via-[#f4f2ec]/75 to-[#164e47]/14',
  },
  {
    id: 's10',
    clipPath: 'polygon(28% 58%, 50% 52%, 46% 79%, 22% 86%)',
    tx: '-38px',
    ty: '68px',
    tz: '215px',
    rx: '-0.9',
    ry: '-0.3',
    rz: '0.4',
    rot: '-17deg',
    sc: '0.78',
    delay: '16ms',
    tint: 'from-[#faf9f6]/88 via-white/75 to-[#875510]/12',
  },
  {
    id: 's11',
    clipPath: 'polygon(50% 52%, 74% 55%, 71% 83%, 46% 79%)',
    tx: '44px',
    ty: '72px',
    tz: '220px',
    rx: '-0.8',
    ry: '0.4',
    rz: '-0.3',
    rot: '20deg',
    sc: '0.78',
    delay: '14ms',
    tint: 'from-white/88 via-[#eaf3f1]/65 to-[#164e47]/16',
  },
  {
    id: 's12',
    clipPath: 'polygon(74% 55%, 100% 66%, 100% 100%, 71% 83%)',
    tx: '125px',
    ty: '105px',
    tz: '150px',
    rx: '-0.6',
    ry: '0.8',
    rz: '0.5',
    rot: '27deg',
    sc: '0.83',
    delay: '30ms',
    tint: 'from-white/82 via-[#fbf3e4]/60 to-[#164e47]/15',
  },
  {
    id: 's13',
    clipPath: 'polygon(0% 100%, 22% 86%, 46% 79%, 52% 100%)',
    tx: '-30px',
    ty: '130px',
    tz: '130px',
    rx: '-0.9',
    ry: '0.1',
    rz: '-0.3',
    rot: '-14deg',
    sc: '0.85',
    delay: '42ms',
    tint: 'from-[#f4f2ec]/88 via-white/70 to-[#164e47]/10',
  },
  {
    id: 's14',
    clipPath: 'polygon(46% 79%, 71% 83%, 100% 100%, 52% 100%)',
    tx: '40px',
    ty: '128px',
    tz: '135px',
    rx: '-0.9',
    ry: '0.2',
    rz: '0.3',
    rot: '16deg',
    sc: '0.85',
    delay: '44ms',
    tint: 'from-white/85 via-[#eaf3f1]/55 to-[#164e47]/12',
  },
];

function getRouteSection(pathname: string): string {
  if (pathname.startsWith('/chat')) return 'chat';
  if (pathname.startsWith('/admin')) return 'admin';
  if (pathname.startsWith('/login')) return 'login';
  return 'dashboard';
}

/**
 * Renders a 3D faceted glass-shatter transition when switching between major
 * portal sections, fracturing frosted shards outward to reveal the next view.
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
    }, 880);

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
          '--tz': shard.tz,
          '--rx': shard.rx,
          '--ry': shard.ry,
          '--rz': shard.rz,
          '--rot': shard.rot,
          '--sc': shard.sc,
          animationDelay: shard.delay,
        } as CSSProperties;

        return (
          <div
            key={shard.id}
            style={style}
            className={`slcm-shatter-shard absolute inset-0 bg-gradient-to-br ${shard.tint} backdrop-blur-[10px] shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.92),inset_0_0_18px_rgba(22,78,71,0.18)] drop-shadow-[0_12px_20px_rgba(20,24,31,0.18)]`}
          />
        );
      })}
    </div>
  );
}
