import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserMockup } from './components/BrowserMockup';
import { AnimatedCursor } from './components/AnimatedCursor';
import { TourDashboard } from './tour/TourDashboard';
import { TourRunDetail } from './tour/TourRunDetail';
import { TourSettings } from './tour/TourSettings';
import { TourUsage } from './tour/TourUsage';
import { Star } from 'lucide-react';

export const ProductTour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Phased Timings
  const isDashboard = frame < 320;
  const isRunDetail = frame >= 320 && frame < 750;
  const isSettings = frame >= 750 && frame < 1050;
  const isUsage = frame >= 1050 && frame < 1300;
  const isOutro = frame >= 1300;

  // 2. Dynamic URL
  const currentUrl = isDashboard
    ? 'localhost:5173/dashboard'
    : isRunDetail
    ? 'localhost:5173/runs/cmx1ux4x10000pcnmwjo2b92m'
    : isSettings
    ? 'localhost:5173/repos/priyanshnihalani/heal-test/settings'
    : isUsage
    ? 'localhost:5173/usage'
    : 'localhost:5173/dashboard';

  // 3. Dynamic Active Navigation
  const activeNav = isDashboard || isRunDetail
    ? 'dashboard'
    : isSettings
    ? 'settings'
    : 'usage';

  // 4. Run Detail Tab State
  const runActiveTab: 'terminal' | 'patch' | 'sandbox' =
    frame < 470 ? 'terminal' : frame < 610 ? 'patch' : 'sandbox';

  // 5. Settings Test Command State
  const testCommand = frame < 920 ? 'npm test -- --bail' : 'pytest -x';

  // 6. Cursor Interpolation Coordinates
  let cursorX = 300;
  let cursorY = 200;
  let isClicking = false;

  if (isDashboard) {
    cursorX = interpolate(frame, [0, 100, 240, 290], [300, 1150, 750, 750], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [0, 100, 240, 290], [200, 280, 520, 520], { extrapolateRight: 'clamp' });
    isClicking = frame >= 285 && frame <= 305;
  } else if (isRunDetail) {
    if (frame < 470) {
      cursorX = interpolate(frame, [320, 420, 460], [600, 780, 780], { extrapolateRight: 'clamp' });
      cursorY = interpolate(frame, [320, 420, 460], [400, 315, 315], { extrapolateRight: 'clamp' });
      isClicking = frame >= 460 && frame <= 470;
    } else if (frame < 610) {
      cursorX = interpolate(frame, [470, 560, 600], [780, 920, 920], { extrapolateRight: 'clamp' });
      cursorY = interpolate(frame, [470, 560, 600], [315, 315, 315], { extrapolateRight: 'clamp' });
      isClicking = frame >= 600 && frame <= 610;
    } else {
      cursorX = interpolate(frame, [610, 700], [920, 1100], { extrapolateRight: 'clamp' });
      cursorY = interpolate(frame, [610, 700], [315, 450], { extrapolateRight: 'clamp' });
    }
  } else if (isSettings) {
    cursorX = interpolate(frame, [750, 880, 915], [300, 720, 720], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [750, 880, 915], [300, 555, 555], { extrapolateRight: 'clamp' });
    isClicking = frame >= 910 && frame <= 925;
  } else if (isUsage) {
    cursorX = interpolate(frame, [1050, 1200], [400, 950], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [1050, 1200], [300, 420], { extrapolateRight: 'clamp' });
  }

  // Camera perspective zoom for Outro
  const outroScale = isOutro
    ? spring({ frame: frame - 1300, fps, config: { damping: 16 } })
    : 1;

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#05070A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '100%',
      }}
    >
      {/* Background ambient lighting */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '1200px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Browser Window with simulated mouse */}
      <div
        style={{
          transform: `scale(${isOutro ? interpolate(outroScale, [0, 1], [1, 0.78]) : 1})`,
          transition: 'transform 0.4s ease',
          position: 'relative',
        }}
      >
        <BrowserMockup url={currentUrl} activeNav={activeNav}>
          {isDashboard && <TourDashboard isRowHovered={frame >= 240} />}
          {isRunDetail && <TourRunDetail activeTab={runActiveTab} />}
          {isSettings && <TourSettings currentTestCommand={testCommand} />}
          {(isUsage || isOutro) && <TourUsage />}
        </BrowserMockup>

        {/* Animated Mouse Cursor (visible until outro) */}
        {!isOutro && <AnimatedCursor x={cursorX} y={cursorY} isClicking={isClicking} />}
      </div>

      {/* Outro Overlay */}
      {isOutro && (
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            animation: 'fadeIn 0.5s ease',
          }}
        >
          <div
            style={{
              fontSize: '48px',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, #FFFFFF 40%, #94A3B8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px',
            }}
          >
            Soigné 🩺✨
          </div>
          <div style={{ fontSize: '20px', color: '#CBD5E1', marginBottom: '20px' }}>
            Autonomous Self-Healing CI/CD Platform for GitHub
          </div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 24px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#F8FAFC',
              fontSize: '16px',
              fontWeight: 600,
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
            }}
          >
            <Star size={18} color="#FBBF24" fill="#FBBF24" />
            <span>Open Source on GitHub: github.com/priyanshnihalani/soigne</span>
          </div>
        </div>
      )}
    </div>
  );
};
