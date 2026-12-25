import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AlertCircle, Clock, XCircle } from 'lucide-react';

export const Scene1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const introScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  // Pulse intensity for the red alert (after frame 45)
  const alertTrigger = Math.max(0, frame - 45);
  const pulse = Math.sin(alertTrigger * 0.2) * 0.15 + 0.85;

  // Text fade-in
  const textOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
      {/* Background radial gradient */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '600px',
          background: frame > 45 ? 'radial-gradient(circle, rgba(239, 68, 68, 0.18) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          transition: 'all 0.5s ease',
        }}
      />

      {/* Top context pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 18px',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          fontSize: '18px',
          color: '#94a3b8',
          marginBottom: '32px',
          opacity: textOpacity,
        }}
      >
        <Clock size={18} color="#94a3b8" />
        <span>7:30 PM — Packing up to head home...</span>
      </div>

      {/* Main card */}
      <div
        style={{
          transform: `scale(${introScale})`,
          width: '900px',
          background: 'rgba(13, 17, 23, 0.85)',
          backdropFilter: 'blur(16px)',
          border: frame > 45 ? '1px solid rgba(239, 68, 68, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          boxShadow: frame > 45 ? `0 0 50px rgba(239, 68, 68, ${pulse * 0.4})` : '0 20px 40px rgba(0,0,0,0.4)',
          overflow: 'hidden',
        }}
      >
        {/* Window header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
          </div>
          <span style={{ fontSize: '14px', color: '#64748b', fontFamily: 'monospace' }}>
            GitHub Actions · workflow_run
          </span>
          <div style={{ width: '40px' }} />
        </div>

        {/* Card Body */}
        <div style={{ padding: '36px' }}>
          {frame < 45 ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: '24px', color: '#cbd5e1', fontWeight: 600 }}>
                Pushing last commit of the day...
              </div>
              <div style={{ color: '#64748b', fontSize: '16px', marginTop: '8px' }}>
                feat: calculateDiscount logic update (commit d134403)
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(239, 68, 68, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                  }}
                >
                  <XCircle size={28} color="#ef4444" />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#f87171' }}>
                    CI Pipeline Failed on main
                  </div>
                  <div style={{ fontSize: '15px', color: '#94a3b8', marginTop: '4px' }}>
                    Run #46256797139 failed in 24s
                  </div>
                </div>
              </div>

              {/* Log Snippet */}
              <div
                style={{
                  background: '#090d13',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  fontFamily: 'monospace',
                  fontSize: '15px',
                  lineHeight: '1.6',
                }}
              >
                <div style={{ color: '#64748b' }}>&gt; node index.js</div>
                <div style={{ color: '#94a3b8' }}>file:///app/index.js:7</div>
                <div style={{ color: '#fca5a5', fontWeight: 600 }}>
                  return price - (price * (discountPercent / 100);
                </div>
                <div style={{ color: '#ef4444', fontWeight: 700 }}>
                  ^ SyntaxError: Unexpected token &apos;;&apos;
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtitle bottom banner */}
      <div
        style={{
          marginTop: '40px',
          fontSize: '26px',
          fontWeight: 600,
          color: '#e2e8f0',
          textAlign: 'center',
          maxWidth: '850px',
          opacity: textOpacity,
          letterSpacing: '-0.02em',
        }}
      >
        {frame > 45 ? (
          <span>
            Trapped at your desk digging through thousands of lines of logs...
          </span>
        ) : (
          <span>Ready to sign off for the evening...</span>
        )}
      </div>
    </div>
  );
};
