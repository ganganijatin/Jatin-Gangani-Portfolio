import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Exact Aerukart-style grid-stacked letter roll animation.
 */
export const RollingText: React.FC<RollingTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`roll-root ${className}`}>
      <span className="roll-label">{text}</span>
      <span className="roll-track" aria-hidden="true">
        {Array.from(text).map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="roll-letter"
            data-letter={char === ' ' ? '\u00A0' : char}
            style={{ ['--roll-delay' as string]: `${idx * 16}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
};
