import React from 'react';

interface AnimatedCursorProps {
  x: number;
  y: number;
  isClicking?: boolean;
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({ x, y, isClicking = false }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: y,
        left: x,
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'transform 0.05s ease',
      }}
    >
      {/* Click ripple animation */}
      {isClicking && (
        <div
          style={{
            position: 'absolute',
            top: '-10px',
            left: '-10px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '2px solid rgba(59, 130, 246, 0.8)',
            backgroundColor: 'rgba(59, 130, 246, 0.25)',
            transform: 'scale(1.5)',
            opacity: 0.8,
          }}
        />
      )}

      {/* Modern sleek macOS cursor SVG */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.4))',
          transform: isClicking ? 'scale(0.9)' : 'scale(1)',
        }}
      >
        <path
          d="M5.5 3.5L18.5 11.5L12 13.5L9.5 20L5.5 3.5Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
