import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GitPullRequest, ExternalLink, Check, Star } from 'lucide-react';

export const Scene6DeliveryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 85 },
  });

  const outroFade = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showFinalCard = frame >= 85;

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
      {/* Radial ambient light */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '1000px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, rgba(139, 92, 246, 0.12) 50%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      {!showFinalCard ? (
        /* Part A: Pull Request Card */
        <div style={{ transform: `scale(${prScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div
            style={{
              width: '920px',
              background: '#0d1117',
              borderRadius: '20px',
              border: '1px solid rgba(34, 197, 94, 0.4)',
              boxShadow: '0 25px 60px rgba(34, 197, 94, 0.15)',
              padding: '36px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: '999px',
                    background: 'rgba(34, 197, 94, 0.15)',
                    border: '1px solid #22c55e',
                    color: '#4ade80',
                    fontSize: '14px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <GitPullRequest size={16} />
                  <span>Pull Request #1 Opened</span>
                </div>
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>priyanshnihalani/heal-test</span>
              </div>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Total execution: 42s · 1.6K tokens</span>
            </div>

            <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#f8fafc', margin: '0 0 16px 0' }}>
              fix(ci): resolve syntax error in calculateDiscount
            </h3>

            <div style={{ display: 'flex', gap: '10px' }}>
              <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.06)', color: '#94a3b8', fontSize: '13px' }}>
                soigne-verified
              </span>
              <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.06)', color: '#94a3b8', fontSize: '13px' }}>
                automated-fix
              </span>
              <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', fontSize: '13px' }}>
                gemini-2.5-flash
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Part B: Grand Outro Branding Card */
        <div
          style={{
            opacity: outroFade,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '72px',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              marginBottom: '16px',
              background: 'linear-gradient(135deg, #ffffff 40%, #94a3b8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Soigné 🩺✨
          </div>

          <p style={{ fontSize: '28px', color: '#cbd5e1', maxWidth: '750px', margin: '0 0 32px 0', lineHeight: '1.4' }}>
            Autonomous Self-Healing CI/CD, Crafted with Elegance.
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 28px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              fontSize: '20px',
              fontWeight: 600,
              color: '#f8fafc',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            }}
          >
            <Star size={20} color="#fbbf24" fill="#fbbf24" />
            <span>Open Source on GitHub: github.com/priyanshnihalani/soigne</span>
          </div>

          <div style={{ marginTop: '24px', fontSize: '15px', color: '#64748b' }}>
            JavaScript / TypeScript · Python · Go · Rust · Java · Google Gemini BYOK
          </div>
        </div>
      )}
    </div>
  );
};
