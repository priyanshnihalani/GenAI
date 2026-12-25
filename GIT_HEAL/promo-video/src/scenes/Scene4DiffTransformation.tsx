import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FileCode, Sparkles, Check } from 'lucide-react';

export const Scene4DiffTransformation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 85 },
  });

  // Transition from showing deletion to addition around frame 70
  const isTransformed = frame > 65;
  const greenGlow = Math.sin(frame * 0.12) * 0.15 + 0.85;

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#07090e',
        color: '#f8fafc',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '100%',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '900px',
          height: '500px',
          background: isTransformed ? 'radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Header text */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            color: '#34d399',
            fontSize: '15px',
            fontWeight: 700,
            marginBottom: '12px',
          }}
        >
          <Sparkles size={16} />
          <span>Surgical Code Synthesis</span>
        </div>
        <h2 style={{ fontSize: '42px', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
          Zero Hallucination. Zero Fluff.
        </h2>
      </div>

      {/* Code Diff Card */}
      <div
        style={{
          transform: `scale(${cardScale})`,
          width: '980px',
          background: '#0d1117',
          borderRadius: '16px',
          border: isTransformed ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(239, 68, 68, 0.3)',
          boxShadow: isTransformed ? `0 20px 50px rgba(16, 185, 129, ${greenGlow * 0.25})` : '0 20px 50px rgba(0,0,0,0.5)',
          overflow: 'hidden',
        }}
      >
        {/* File Header */}
        <div
          style={{
            height: '44px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#cbd5e1', fontSize: '14px', fontFamily: 'monospace' }}>
            <FileCode size={16} color="#38bdf8" />
            <strong>index.js</strong>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <span style={{ fontSize: '12px', color: '#34d399', fontWeight: 600 }}>+1 addition</span>
            <span style={{ fontSize: '12px', color: '#f87171', fontWeight: 600 }}>-1 deletion</span>
          </div>
        </div>

        {/* Code Lines */}
        <div
          style={{
            padding: '24px',
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontSize: '16px',
            lineHeight: '1.9',
          }}
        >
          <div style={{ color: '#64748b' }}>
            <span style={{ width: '40px', display: 'inline-block', opacity: 0.5 }}>4</span>
            export function calculateDiscount(price, discountPercent) &#123;
          </div>
          <div style={{ color: '#64748b' }}>
            <span style={{ width: '40px', display: 'inline-block', opacity: 0.5 }}>5</span>
            &nbsp;&nbsp;if (price &lt; 0) throw new Error(&apos;Price cannot be negative&apos;);
          </div>
          <div style={{ color: '#64748b' }}>
            <span style={{ width: '40px', display: 'inline-block', opacity: 0.5 }}>6</span>
            &nbsp;&nbsp;// BUG: Missing closing parenthesis on expression
          </div>

          {/* Line 7: The deletion (before frame 65) */}
          {!isTransformed ? (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.15)',
                borderLeft: '4px solid #ef4444',
                color: '#fca5a5',
                padding: '2px 0',
              }}
            >
              <span style={{ width: '40px', display: 'inline-block', opacity: 0.5 }}>7</span>
              - &nbsp;return price - (price * (discountPercent / 100);
            </div>
          ) : (
            /* Line 7: The addition (after frame 65) */
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.2)',
                borderLeft: '4px solid #10b981',
                color: '#6ee7b7',
                fontWeight: 600,
                padding: '2px 0',
                boxShadow: 'inset 0 0 15px rgba(16, 185, 129, 0.15)',
              }}
            >
              <span style={{ width: '40px', display: 'inline-block', opacity: 0.5 }}>7</span>
              + &nbsp;return price - (price * (discountPercent / 100));
            </div>
          )}

          <div style={{ color: '#64748b' }}>
            <span style={{ width: '40px', display: 'inline-block', opacity: 0.5 }}>8</span>
            &#125;
          </div>
        </div>
      </div>

      {/* Pill details */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '15px' }}>
          <Check size={18} color="#34d399" />
          <span>Surgical 1-Line Fix</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '15px' }}>
          <Check size={18} color="#34d399" />
          <span>Zero Hallucinated Edits</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '15px' }}>
          <Check size={18} color="#34d399" />
          <span>Exact AST Compiler Alignment</span>
        </div>
      </div>
    </div>
  );
};
