import { useState, type PointerEvent } from 'react';

export interface FollowTextProps {
  text: string;
  className?: string;
}

/**
 * Splits a display headline into individual characters that subtly respond
 * to cursor proximity while keeping an intact accessible string for screen readers.
 */
export function FollowText({ text, className = '' }: FollowTextProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const chars = Array.from(text);

  function handlePointerLeave() {
    setHoveredIndex(null);
  }

  function handleCharEnter(index: number, event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType === 'touch') return;
    setHoveredIndex(index);
  }

  return (
    <span
      aria-label={text}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
    >
      <span aria-hidden="true" className="inline">
        {chars.map((char, index) => {
          const distance =
            hoveredIndex === null ? Infinity : Math.abs(index - hoveredIndex);

          let transform = 'translateY(0px) scale(1)';
          let colorClass = '';

          if (distance === 0) {
            transform = 'translateY(-3px) scale(1.06)';
            colorClass = 'text-accent';
          } else if (distance === 1) {
            transform = 'translateY(-1.5px) scale(1.03)';
          } else if (distance === 2) {
            transform = 'translateY(-0.5px) scale(1.01)';
          }

          return (
            <span
              key={`${index}-${char}`}
              onPointerEnter={(e) => handleCharEnter(index, e)}
              style={{
                transform,
                transition:
                  'transform 220ms var(--ease-silk), color 220ms var(--ease-silk)',
              }}
              className={[
                'inline-block will-change-transform motion-reduce:!transform-none',
                char === ' ' ? 'w-[0.26em]' : '',
                colorClass,
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
      </span>
    </span>
  );
}

