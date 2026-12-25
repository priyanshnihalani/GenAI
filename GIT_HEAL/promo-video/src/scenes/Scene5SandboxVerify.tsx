import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShieldCheck, CheckCircle2, Box } from 'lucide-react';

export const Scene5SandboxVerify: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const containerScale = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 90 },
  });

  const check1 = frame >= 25;
  const check2 = frame >= 55;
  const check3 = frame >= 85;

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
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '900px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'rgba(37, 99, 235, 0.15)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            color: '#60a5fa',
            fontSize: '15px',
            fontWeight: 700,
            marginBottom: '12px',
          }}
        >
          <Box size={16} />
          <span>Container Sandbox Verification</span>
        </div>
        <h2 style={{ fontSize: '42px', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
          Never Blind-Commit.
        </h2>
      </div>

      {/* Main Container Card */}
      <div
        style={{
          transform: `scale(${containerScale})`,
          width: '880px',
          background: '#0d1117',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '36px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        {/* Tier 1 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderRadius: '12px',
            background: check1 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.03)',
            border: check1 ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(255, 255, 255, 0.06)',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontFamily: 'monospace', color: '#94a3b8', fontSize: '15px' }}>
              git diff --check
            </span>
          </div>
          {check1 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontWeight: 600, fontSize: '14px' }}>
              <CheckCircle2 size={18} />
              <span>Clean Whitespace & 0 Conflict Markers</span>
            </div>
          ) : (
            <span style={{ color: '#64748b', fontSize: '14px' }}>Checking...</span>
          )}
        </div>

        {/* Tier 2 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderRadius: '12px',
            background: check2 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.03)',
            border: check2 ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(255, 255, 255, 0.06)',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontFamily: 'monospace', color: '#94a3b8', fontSize: '15px' }}>
              node --check index.js
            </span>
          </div>
          {check2 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontWeight: 600, fontSize: '14px' }}>
              <CheckCircle2 size={18} />
              <span>AST Static Syntax Clean (0 Errors)</span>
            </div>
          ) : (
            <span style={{ color: '#64748b', fontSize: '14px' }}>Compiling AST...</span>
          )}
        </div>

        {/* Tier 3 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderRadius: '12px',
            background: check3 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
            border: check3 ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(255, 255, 255, 0.06)',
            boxShadow: check3 ? '0 0 30px rgba(16, 185, 129, 0.2)' : 'none',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontFamily: 'monospace', color: '#94a3b8', fontSize: '15px' }}>
              npm test (Repository Test Suite)
            </span>
          </div>
          {check3 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontWeight: 700, fontSize: '15px' }}>
              <CheckCircle2 size={20} />
              <span>All Test Suites Passed in 1.7s</span>
            </div>
          ) : (
            <span style={{ color: '#64748b', fontSize: '14px' }}>Executing test suite...</span>
          )}
        </div>
      </div>

      <div style={{ marginTop: '28px', color: '#94a3b8', fontSize: '16px' }}>
        Automatic 3-attempt self-correction loop if any compiler error occurs
      </div>
    </div>
  );
};
