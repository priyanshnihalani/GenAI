import React, { useEffect } from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Audio, interpolate, spring, Easing, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import './frontend/index.css';
import { GitHubActionsPage } from './components/GitHubActionsPage';
import { AuthProvider } from './frontend/context/AuthContext';
import AppShell from './frontend/components/common/AppShell';
import DashboardPage from './frontend/components/dashboard/DashboardPage';
import RunDetailPage from './frontend/components/runs/RunDetailPage';
import HealedPrsPage from './frontend/components/prs/HealedPrsPage';
import RepoSettingsPage from './frontend/components/repos/RepoSettingsPage';
import UsagePage from './frontend/components/usage/UsagePage';
import { THEME_PRESETS, applyTheme } from './frontend/utils/themeManager';
import { setPromoStage, setPromoDetailTab, setPromoScrollY, type PromoStage } from './frontend/services/promoData';
import { Lock } from 'lucide-react';

// CSS variable style map matching THEME_PRESETS.light so exact theme renders consistently
const LIGHT_THEME_VARS: React.CSSProperties = {
  ['--gh-bg' as string]: '#F8FAFC',
  ['--gh-surface' as string]: '#FFFFFF',
  ['--gh-border' as string]: '#E2E8F0',
  ['--gh-text-main' as string]: '#0F172A',
  ['--gh-text-muted' as string]: '#64748B',
  ['--gh-header-title' as string]: '#0F172A',
  ['--gh-header-desc' as string]: '#475569',
  ['--gh-accent' as string]: '#0F172A',
  ['--gh-surface-subtle' as string]: '#F8FAFC',
  ['--gh-surface-elevated' as string]: '#F1F5F9',
  ['--gh-border-subtle' as string]: '#E2E8F0',
  fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
};

interface SceneMeta {
  start: number;
  end: number;
  caption: string;
  subcaption: string;
}

const SCENE_CAPTIONS: SceneMeta[] = [
  { start: 0, end: 135, caption: 'CI Breaks Happen.', subcaption: 'GitHub Actions workflow fails on commit d134403' },
  { start: 135, end: 330, caption: 'Autonomous Interception.', subcaption: 'Soigné detects failures and isolates regressions instantly' },
  { start: 330, end: 600, caption: 'Live Self-Healing Pipeline.', subcaption: 'Real-time SSE execution stream from diagnosis to PR' },
  { start: 600, end: 680, caption: 'Exact Root Cause Isolation.', subcaption: 'Scrapes matrix logs down to file and line number' },
  { start: 680, end: 760, caption: 'Surgical AST Patching.', subcaption: 'Minimal unified diffs with zero unrelated edits' },
  { start: 760, end: 840, caption: 'Verified Before Merge.', subcaption: 'Docker sandbox checks syntax & tests before opening a PR' },
  { start: 840, end: 990, caption: 'Polyglot Pull Requests.', subcaption: 'Clean verified fixes across JS, TS, Python, and Go' },
  { start: 990, end: 1140, caption: 'Gemini BYOK & Sandbox Rules.', subcaption: 'Custom test overrides and automatic 429 model failover' },
  { start: 1140, end: 1260, caption: 'Full Token Transparency.', subcaption: 'Real usage metrics tracked per stage in PostgreSQL' },
];

export const ExactWebsitePromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  useEffect(() => {
    applyTheme(THEME_PRESETS.light);
  }, []);

  // Scene routing flags (1350 frames total = 45s @ 30fps)
  const isGithubFailure = frame < 135;
  const isDashboard = frame >= 135 && frame < 330;
  const isRunDetail = frame >= 330 && frame < 840;
  const isPrs = frame >= 840 && frame < 990;
  const isRepoSettings = frame >= 990 && frame < 1140;
  const isUsage = frame >= 1140 && frame < 1260;
  const isOutro = frame >= 1260;

  // Synchronous stage progression inside RunDetail
  let promoStage: PromoStage = 4;
  if (isDashboard) promoStage = 0;
  else if (frame >= 330 && frame < 400) promoStage = 1; // Investigating
  else if (frame >= 400 && frame < 470) promoStage = 2; // Patching
  else if (frame >= 470 && frame < 535) promoStage = 3; // Verifying
  else promoStage = 4; // PR opened
  setPromoStage(promoStage);

  // Synchronous active tab in RunDetail
  let detailTab: 'terminal' | 'root_cause' | 'patch' | 'sandbox' | 'reasoning' = 'terminal';
  if (frame >= 600 && frame < 680) detailTab = 'root_cause';
  else if (frame >= 680 && frame < 760) detailTab = 'patch';
  else if (frame >= 760) detailTab = 'sandbox';
  setPromoDetailTab(detailTab);

  // Route for MemoryRouter
  const currentPath = isDashboard || isOutro
    ? '/dashboard'
    : isRunDetail
    ? '/runs/cmx1ux4x10000pcnmwjo2b92m'
    : isPrs
    ? '/prs'
    : isRepoSettings
    ? '/repos/repo_heal_test/settings'
    : isUsage
    ? '/usage'
    : '/dashboard';

  const addressBarText = isGithubFailure
    ? 'github.com/priyanshnihalani/heal-test/actions'
    : `localhost:5173${currentPath}`;

  // Smooth internal scroll per page
  let scrollY = 0;
  if (isDashboard) {
    scrollY = interpolate(frame, [175, 295], [0, 620], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (isRepoSettings) {
    scrollY = interpolate(frame, [1020, 1115], [0, 340], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (isUsage) {
    scrollY = interpolate(frame, [1165, 1240], [0, 220], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
  }
  setPromoScrollY(scrollY);

  // ==========================================================
  // Pure Big-Tech 3D Camera Choreography (No Mouse Cursor)
  // ==========================================================
  const sceneStart = isGithubFailure
    ? 0
    : isDashboard
    ? 135
    : isRunDetail
    ? 330
    : isPrs
    ? 840
    : isRepoSettings
    ? 990
    : isUsage
    ? 1140
    : 1260;

  const localFrame = frame - sceneStart;
  const sceneEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 90, mass: 0.9 },
  });

  // Gentle sweeping 3D perspective camera per scene
  let camScale = 0.94;
  let camRotateX = 0;
  let camRotateY = 0;
  let camTranslateX = 0;
  let camTranslateY = 0;

  if (isGithubFailure) {
    camScale = interpolate(frame, [0, 135], [0.92, 1.04], { easing: Easing.out(Easing.cubic) });
    camRotateY = interpolate(frame, [0, 135], [-4, 1.5], { easing: Easing.inOut(Easing.sin) });
    camRotateX = interpolate(frame, [0, 135], [3, 0.5], { easing: Easing.inOut(Easing.sin) });
  } else if (isDashboard) {
    camScale = interpolate(sceneEnter, [0, 1], [0.9, 0.96]) + interpolate(frame, [135, 330], [0, 0.03]);
    camRotateY = interpolate(frame, [135, 330], [4, -2.5], { easing: Easing.inOut(Easing.sin) });
    camRotateX = interpolate(frame, [135, 330], [4, 1], { easing: Easing.inOut(Easing.sin) });
  } else if (isRunDetail) {
    if (frame < 600) {
      // Smooth slow dolly-in across timeline & terminal progression
      camScale = interpolate(frame, [330, 600], [0.95, 1.03], { easing: Easing.inOut(Easing.sin) });
      camRotateY = interpolate(frame, [330, 600], [-3, 2], { easing: Easing.inOut(Easing.sin) });
      camRotateX = interpolate(frame, [330, 600], [2.5, 0.5], { easing: Easing.inOut(Easing.sin) });
    } else {
      // Gentle glide to right-column inspection tabs (Root Cause -> Patch -> Sandbox)
      camScale = interpolate(frame, [600, 840], [1.03, 1.06], { easing: Easing.inOut(Easing.sin) });
      camRotateY = interpolate(frame, [600, 840], [2, -3.5], { easing: Easing.inOut(Easing.sin) });
      camTranslateX = interpolate(frame, [600, 840], [-20, -65], { easing: Easing.inOut(Easing.cubic) });
    }
  } else if (isPrs) {
    camScale = interpolate(sceneEnter, [0, 1], [0.92, 0.98]);
    camRotateY = interpolate(frame, [840, 990], [3.5, -2], { easing: Easing.inOut(Easing.sin) });
    camRotateX = 1.5;
  } else if (isRepoSettings) {
    camScale = interpolate(frame, [990, 1140], [0.95, 1.01], { easing: Easing.inOut(Easing.sin) });
    camRotateY = interpolate(frame, [990, 1140], [-3, 2], { easing: Easing.inOut(Easing.sin) });
    camRotateX = 2;
  } else if (isUsage) {
    camScale = interpolate(frame, [1140, 1260], [0.94, 0.99], { easing: Easing.inOut(Easing.sin) });
    camRotateY = interpolate(frame, [1140, 1260], [3, -1.5], { easing: Easing.inOut(Easing.sin) });
    camRotateX = 1.5;
  } else if (isOutro) {
    camScale = interpolate(frame, [1260, 1620], [0.94, 0.84], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    camRotateX = 6;
  }

  // Outro overlay animation
  const outroOpacity = isOutro
    ? spring({ frame: frame - 1260, fps, config: { damping: 18, stiffness: 70 } })
    : 0;

  // Active keynote caption
  const activeCaption = SCENE_CAPTIONS.find((c) => frame >= c.start && frame < c.end);
  const captionLocal = activeCaption ? frame - activeCaption.start : 0;
  const captionTotal = activeCaption ? activeCaption.end - activeCaption.start : 60;
  const captionOpacity = activeCaption
    ? interpolate(captionLocal, [0, 12, captionTotal - 12, captionTotal], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <div
      style={{
        width: '1920px',
        height: '1080px',
        background: 'radial-gradient(ellipse at 50% 25%, #1E293B 0%, #090D16 65%, #030508 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        perspective: '1800px',
        ...LIGHT_THEME_VARS,
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap"
        rel="stylesheet"
      />
      <Audio src={staticFile('audio/voiceover.wav')} volume={1} />

      {/* Ambient Subtle Lighting Rim */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '1400px',
          height: '620px',
          background: isGithubFailure
            ? 'radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, transparent 70%)'
            : promoStage === 4 && isRunDetail
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 70%)',
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Floating Browser Showcase */}
      <div
        style={{
          width: '1760px',
          height: '960px',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 40px 120px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#FFFFFF',
          position: 'relative',
          transform: `translate3d(${camTranslateX}px, ${camTranslateY}px, 0) scale(${camScale}) rotateX(${camRotateX}deg) rotateY(${camRotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Minimal Clean Top Browser Bar */}
        <div
          style={{
            height: '44px',
            background: '#F1F5F9',
            borderBottom: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: '14px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#EF4444' }} />
            <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#F59E0B' }} />
            <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#10B981' }} />
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: '580px',
              margin: '0 auto',
              height: '28px',
              background: '#FFFFFF',
              borderRadius: '8px',
              border: '1px solid #CBD5E1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 12px',
              gap: '7px',
              color: '#334155',
              fontSize: '12px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <Lock size={11} color="#10B981" />
            <span>{addressBarText}</span>
          </div>
          <div style={{ width: '50px' }} />
        </div>

        {/* Exact Website Content Viewport */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
            transform: 'translateZ(0)', // Pins fixed FloatingSidebar cleanly inside frame
          }}
        >
          {isGithubFailure ? (
            <GitHubActionsPage />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                backgroundColor: '#F8FAFC',
                position: 'relative',
              }}
            >
              <MemoryRouter key={currentPath} initialEntries={[currentPath]}>
                <AuthProvider>
                  <div style={{ width: '100%', height: '100%' }}>
                    <AppShell>
                      <Routes>
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/runs/:id" element={<RunDetailPage />} />
                        <Route path="/prs" element={<HealedPrsPage />} />
                        <Route path="/repos/:id/settings" element={<RepoSettingsPage />} />
                        <Route path="/usage" element={<UsagePage />} />
                      </Routes>
                    </AppShell>
                  </div>
                </AuthProvider>
              </MemoryRouter>
            </div>
          )}
        </div>
      </div>

      {/* Sleek Google/Apple Keynote Lower-Third Caption Pill */}
      {!isOutro && activeCaption && (
        <div
          style={{
            position: 'absolute',
            bottom: '34px',
            left: '50%',
            transform: `translate(-50%, ${interpolate(captionOpacity, [0, 1], [12, 0])}px)`,
            opacity: captionOpacity,
            padding: '12px 26px',
            borderRadius: '9999px',
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            zIndex: 50,
          }}
        >
          <span
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
            }}
          >
            {activeCaption.caption}
          </span>
          <span style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.2)' }} />
          <span
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: '#CBD5E1',
            }}
          >
            {activeCaption.subcaption}
          </span>
        </div>
      )}

      {/* Keynote Brand Outro */}
      {isOutro && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `rgba(9, 13, 22, ${outroOpacity * 0.88})`,
            backdropFilter: 'blur(14px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: outroOpacity,
            color: '#FFFFFF',
            textAlign: 'center',
            zIndex: 60,
          }}
        >
          <img
            src={staticFile('GitHeal_AI_Health_Logo.png')}
            alt="Soigné"
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '20px',
              marginBottom: '22px',
              boxShadow: '0 20px 50px rgba(59, 130, 246, 0.3)',
            }}
          />
          <h1 style={{ fontSize: '72px', fontWeight: 800, margin: '0 0 12px 0', letterSpacing: '-0.04em' }}>
            Soigné
          </h1>
          <p style={{ fontSize: '26px', color: '#CBD5E1', margin: '0 0 32px 0', fontWeight: 500 }}>
            Autonomous Self-Healing CI/CD Platform for GitHub
          </p>
          <div
            style={{
              padding: '13px 30px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              fontSize: '18px',
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            Open Source Now · Deploying Soon · github.com/priyanshnihalani/soigne
          </div>
        </div>
      )}
    </div>
  );
};
