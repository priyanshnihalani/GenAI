import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShieldCheck, Zap, GitCommit, CheckCircle2 } from 'lucide-react';

export const Scene2Interception: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const card1 = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 15 } });
  const card2 = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 15 } });
  const card3 = spring({ frame: Math.max(0, frame - 50), fps, config: { damping: 15 } });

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
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Title Badge */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '40px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 24px',
            borderRadius: '999px',
            background: 'rgba(37, 99, 235, 0.15)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            color: '#60a5fa',
            fontSize: '20px',
            fontWeight: 700,
            marginBottom: '16px',
            boxShadow: '0 0 30px rgba(37, 99, 235, 0.3)',
          }}
        >
          <Zap size={22} color="#60a5fa" />
          <span>Autonomous Interception Active</span>
        </div>
        <h1
          style={{
            fontSize: '56px',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            margin: 0,
            background: 'linear-gradient(135deg, #ffffff 40%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Enter Soigné.
        </h1>
        <p style={{ fontSize: '22px', color: '#94a3b8', marginTop: '12px' }}>
          Real-time webhook interception with zero manual prompt engineering
        </p>
      </div>

      {/* 3 Floating Guardrail Cards */}
      <div style={{ display: 'flex', gap: '24px', width: '960px' }}>
        {/* Guard 1 */}
        <div
          style={{
            flex: 1,
            transform: `scale(${card1})`,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <ShieldCheck size={26} color="#38bdf8" />
            <strong style={{ fontSize: '18px', color: '#e2e8f0' }}>Loop Guard</strong>
          </div>
          <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
            Rejects bot-authored runs to completely eliminate recursive CI loops.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px', color: '#34d399', fontSize: '13px', fontWeight: 600 }}>
            <CheckCircle2 size={16} /> Verified Safe
          </div>
        </div>

        {/* Guard 2 */}
        <div
          style={{
            flex: 1,
            transform: `scale(${card2})`,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <GitCommit size={26} color="#a78bfa" />
            <strong style={{ fontSize: '18px', color: '#e2e8f0' }}>Staleness Gate</strong>
          </div>
          <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
            Checks active branch HEAD SHA to skip obsolete commits and save tokens.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px', color: '#34d399', fontSize: '13px', fontWeight: 600 }}>
            <CheckCircle2 size={16} /> Active HEAD d134403
          </div>
        </div>

        {/* Guard 3 */}
        <div
          style={{
            flex: 1,
            transform: `scale(${card3})`,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Zap size={26} color="#34d399" />
            <strong style={{ fontSize: '18px', color: '#e2e8f0' }}>Ephemeral Sandbox</strong>
          </div>
          <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
            Clones clean commit into isolated container before touching remote Git.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px', color: '#34d399', fontSize: '13px', fontWeight: 600 }}>
            <CheckCircle2 size={16} /> Isolated & Clean
          </div>
        </div>
      </div>
    </div>
  );
};
