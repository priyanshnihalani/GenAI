import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { AnimatedCursor } from './components/AnimatedCursor';
import { PipelineTimeline } from './fe/PipelineTimeline';
import { TerminalStream } from './fe/TerminalStream';
import { DiffCard } from './fe/DiffCard';
import { StatusPill } from './fe/StatusPill';
import type { RunStep, TerminalLogEntry, PatchDiff } from './fe/types';
import {
  GitPullRequest,
  ExternalLink,
  RotateCw,
  CheckCircle2,
  Lock,
  ArrowLeft,
  ArrowRight,
  LayoutDashboard,
  GitFork,
  BarChart3,
  Settings,
  Star,
  Check,
} from 'lucide-react';

// Real mock pipeline steps
const STEPS_DATA: RunStep[] = [
  { name: 'Detect', status: 'completed', tokens: 0, summary: 'Manual re-run requested by developer' },
  { name: 'Investigate', status: 'completed', duration: '3s', tokens: 120, summary: "Identified syntax_error in index.js: Unexpected token ';'" },
  { name: 'Patch', status: 'completed', duration: '37s', tokens: 1450, summary: 'Generated code patch across 1 file(s).' },
  { name: 'Verify', status: 'completed', duration: '2s', tokens: 0, summary: 'Verification passed in 2s on attempt 1 (syntax & git clean)' },
  { name: 'Open PR', status: 'completed', duration: '2s', tokens: 0, summary: 'Pull Request #1 opened: https://github.com/priyanshnihalani/heal-test/pull/1' },
];

// Real terminal execution logs
const TERMINAL_LOGS: TerminalLogEntry[] = [
  { line: '[DETECT] Intercepted workflow_run failure for priyanshnihalani/heal-test (commit d134403)', level: 'info', timestamp: '2026-11-29T13:10:28.000Z' },
  { line: "[INVESTIGATE] Scraped error: SyntaxError: Unexpected token ';' on index.js:7", level: 'warn', timestamp: '2026-11-29T13:10:31.000Z' },
  { line: '[WORKSPACE] Cloned clean commit into isolated sandbox (.workspaces/cmx1ux4x)', level: 'info', timestamp: '2026-11-29T13:10:33.000Z' },
  { line: '[AI_ENGINE] Connected to Google Gemini 2.5 Flash via BYOK (Direct API)', level: 'info', timestamp: '2026-11-29T13:10:35.000Z' },
  { line: 'read_workspace_file: inspected index.js (Lines 1-20)', level: 'info', timestamp: '2026-11-29T13:10:45.000Z' },
  { line: '[PATCH] Synthesized surgical patch across 1 file (1,450 tokens)', level: 'success', timestamp: '2026-11-29T13:11:08.000Z' },
  { line: '[DOCKER] Executing node --check index.js in container sandbox', level: 'info', timestamp: '2026-11-29T13:11:10.000Z' },
  { line: '[VERIFY] Verification passed in 1703ms (Git integrity & language checks clean)', level: 'success', timestamp: '2026-11-29T13:11:12.000Z' },
  { line: '[DELIVERY] Pull Request #1 opened: https://github.com/priyanshnihalani/heal-test/pull/1', level: 'success', timestamp: '2026-11-29T13:11:14.000Z' },
];

// Real patch diff
const PATCH_DATA: PatchDiff = {
  filePath: 'index.js',
  additions: 1,
  deletions: 1,
  lines: [
    { type: 'context', code: '@@ -4,7 +4,7 @@ export function calculateDiscount(price, discountPercent) {' },
    { type: 'context', code: "     throw new Error('Price cannot be negative');" },
    { type: 'context', code: '   }' },
    { type: 'context', code: '   // BUG: Missing closing parenthesis on expression' },
    { type: 'del', code: '-  return price - (price * (discountPercent / 100);' },
    { type: 'add', code: '+  return price - (price * (discountPercent / 100));' },
    { type: 'context', code: ' }' },
    { type: 'context', code: ' ' },
  ],
};

export const FullScenarioVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase timings:
  // 1. GitHub Failure Screenshot (0 - 210)
  // 2. Soigné Dashboard (210 - 450)
  // 3. Run Detail Page: Live Terminal (450 - 680)
  // 4. Run Detail Page: Proposed Patch Diff (680 - 820)
  // 5. Run Detail Page: Sandbox Results (820 - 950)
  // 6. View PR on GitHub (950 - 1180)
  // 7. Grand Outro (1180 - 1350)
  const isGithubActions = frame < 210;
  const isDashboard = frame >= 210 && frame < 450;
  const isRunDetail = frame >= 450 && frame < 950;
  const isPrView = frame >= 950 && frame < 1180;
  const isOutro = frame >= 1180;

  // Active detail tab
  const activeDetailTab = frame < 680 ? 'terminal' : frame < 820 ? 'patch' : 'sandbox';

  // Dynamic Browser URL
  const browserUrl = isGithubActions
    ? 'github.com/priyanshnihalani/heal-test/actions'
    : isDashboard
    ? 'localhost:5173/dashboard'
    : isRunDetail
    ? 'localhost:5173/runs/cmx1ux4x10000pcnmwjo2b92m'
    : isPrView
    ? 'github.com/priyanshnihalani/heal-test/pull/1'
    : 'localhost:5173/dashboard';

  // Mouse cursor interpolation
  let cursorX = 960;
  let cursorY = 540;
  let isClicking = false;

  if (isGithubActions) {
    // Zoom in on failing row
    cursorX = interpolate(frame, [0, 150], [960, 420], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [0, 150], [540, 380], { extrapolateRight: 'clamp' });
  } else if (isDashboard) {
    cursorX = interpolate(frame, [210, 360, 420], [300, 750, 750], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [210, 360, 420], [300, 520, 520], { extrapolateRight: 'clamp' });
    isClicking = frame >= 415 && frame <= 430;
  } else if (isRunDetail) {
    if (frame < 680) {
      cursorX = interpolate(frame, [450, 640, 675], [600, 830, 830], { extrapolateRight: 'clamp' });
      cursorY = interpolate(frame, [450, 640, 675], [400, 290, 290], { extrapolateRight: 'clamp' });
      isClicking = frame >= 670 && frame <= 680;
    } else if (frame < 820) {
      cursorX = interpolate(frame, [680, 780, 815], [830, 960, 960], { extrapolateRight: 'clamp' });
      cursorY = interpolate(frame, [680, 780, 815], [290, 290, 290], { extrapolateRight: 'clamp' });
      isClicking = frame >= 810 && frame <= 820;
    } else {
      cursorX = interpolate(frame, [820, 920, 945], [960, 1550, 1550], { extrapolateRight: 'clamp' });
      cursorY = interpolate(frame, [820, 920, 945], [290, 150, 150], { extrapolateRight: 'clamp' });
      isClicking = frame >= 940 && frame <= 950;
    }
  }

  // Camera zoom for GitHub actions
  const ghZoom = isGithubActions
    ? interpolate(frame, [0, 180], [1, 1.15], { extrapolateRight: 'clamp' })
    : 1;

  // Outro scale
  const outroScale = isOutro
    ? spring({ frame: frame - 1180, fps, config: { damping: 14 } })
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
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background radial gradient glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '1300px',
          height: '750px',
          background: isGithubActions
            ? 'radial-gradient(circle, rgba(239, 68, 68, 0.18) 0%, transparent 70%)'
            : isPrView
            ? 'radial-gradient(circle, rgba(34, 197, 94, 0.22) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Browser Window Frame */}
      <div
        style={{
          width: '1720px',
          height: '960px',
          background: '#0B0F17',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 30px 100px rgba(0, 0, 0, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transform: `scale(${isOutro ? interpolate(outroScale, [0, 1], [1, 0.8]) : 1})`,
          transition: 'transform 0.4s ease',
          position: 'relative',
        }}
      >
        {/* Browser Top Controls */}
        <div
          style={{
            height: '52px',
            background: '#0F172A',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 20px',
            gap: '16px',
            zIndex: 10,
          }}
        >
          {/* macOS Traffic Lights */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#EF4444' }} />
            <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#F59E0B' }} />
            <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#10B981' }} />
          </div>

          <div style={{ display: 'flex', gap: '8px', color: '#64748B' }}>
            <ArrowLeft size={16} />
            <ArrowRight size={16} />
            <RotateCw size={15} />
          </div>

          {/* Address Bar */}
          <div
            style={{
              flex: 1,
              maxWidth: '700px',
              margin: '0 auto',
              height: '34px',
              background: '#1E293B',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 12px',
              gap: '8px',
              color: '#E2E8F0',
              fontSize: '13px',
              fontFamily: 'monospace',
            }}
          >
            <Lock size={12} color="#10B981" />
            <span style={{ color: '#10B981' }}>https://</span>
            <span>{browserUrl}</span>
          </div>

          <div style={{ width: '80px' }} />
        </div>

        {/* Browser Viewport */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex' }}>
          {/* SCENE 1: Real GitHub Actions Failure Screenshot */}
          {isGithubActions && (
            <div
              style={{
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <Img
                src={staticFile('github-failure.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${ghZoom})`,
                  transformOrigin: '35% 42%',
                }}
              />
              {/* Red Pulse Overlay on the failing commit */}
              <div
                style={{
                  position: 'absolute',
                  top: '38%',
                  left: '26%',
                  width: '500px',
                  height: '50px',
                  borderRadius: '8px',
                  border: '2px solid rgba(239, 68, 68, 0.8)',
                  boxShadow: '0 0 25px rgba(239, 68, 68, 0.6)',
                  pointerEvents: 'none',
                  animation: 'pulse 1s infinite',
                }}
              />
            </div>
          )}

          {/* SCENE 2: Soigné Dashboard */}
          {isDashboard && (
            <div style={{ flex: 1, display: 'flex', background: '#0F172A', padding: '36px 48px', color: '#F8FAFC' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 800, margin: 0 }}>Autonomous CI/CD Overview</h1>
                    <p style={{ fontSize: '15px', color: '#94A3B8', marginTop: '6px' }}>
                      Real-time pipeline monitoring, regression triage, and automated healing
                    </p>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 16px',
                      background: 'rgba(34, 197, 94, 0.1)',
                      border: '1px solid rgba(34, 197, 94, 0.3)',
                      borderRadius: '999px',
                      color: '#4ADE80',
                      fontSize: '13px',
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>4 Repositories Connected</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                  <div style={{ background: '#1E293B', padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>MONITORED REPOS</div>
                    <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '8px' }}>4</div>
                  </div>
                  <div style={{ background: '#1E293B', padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>FAILURES DETECTED</div>
                    <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '8px' }}>18</div>
                  </div>
                  <div style={{ background: '#1E293B', padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>FIXES VERIFIED</div>
                    <div style={{ fontSize: '32px', fontWeight: 800, color: '#34D399', marginTop: '8px' }}>17</div>
                  </div>
                  <div
                    style={{
                      background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.15) 0%, rgba(30, 41, 59, 1) 100%)',
                      padding: '20px',
                      borderRadius: '14px',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                    }}
                  >
                    <div style={{ fontSize: '13px', color: '#60A5FA', fontWeight: 700 }}>MERGE RATE</div>
                    <div style={{ fontSize: '32px', fontWeight: 800, color: '#60A5FA', marginTop: '8px' }}>94%</div>
                  </div>
                </div>

                {/* Runs list */}
                <div style={{ background: '#1E293B', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.08)', overflow: 'hidden' }}>
                  <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', fontWeight: 700 }}>
                    Active Self-Healing Runs
                  </div>
                  <div
                    style={{
                      padding: '20px 24px',
                      background: frame >= 360 ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                      borderLeft: frame >= 360 ? '4px solid #3B82F6' : '4px solid transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '15px', color: frame >= 360 ? '#60A5FA' : '#F8FAFC' }}>
                        priyanshnihalani/heal-test · main · d134403
                      </div>
                      <div style={{ fontSize: '14px', color: '#CBD5E1', marginTop: '4px' }}>
                        feat: initial test repo with failing CI syntax
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <StatusPill status="PR opened" size="md" />
                      <span style={{ fontSize: '14px', color: '#94A3B8' }}>42s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 3: Real Run Detail Page */}
          {isRunDetail && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0F172A', padding: '32px 48px', color: '#F8FAFC', gap: '20px' }}>
              {/* Header Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '13px', color: '#94A3B8' }}>
                    Dashboard &nbsp;/&nbsp; priyanshnihalani/heal-test &nbsp;/&nbsp; <span style={{ color: '#F8FAFC' }}>d134403</span>
                  </div>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '6px 0 0 0' }}>
                    feat: initial test repo with failing CI syntax
                  </h2>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 18px',
                      background: '#2563EB',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      fontWeight: 700,
                      boxShadow: '0 4px 15px rgba(37, 99, 235, 0.4)',
                    }}
                  >
                    <span>View PR on GitHub</span>
                    <ExternalLink size={15} />
                  </div>
                </div>
              </div>

              {/* Two Column Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '24px', flex: 1 }}>
                {/* Left: REAL PipelineTimeline component */}
                <div>
                  <PipelineTimeline steps={STEPS_DATA} totalDuration="42s" />
                </div>

                {/* Right: Tab view */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* Tab Selector */}
                  <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '12px' }}>
                    <button
                      style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        background: activeDetailTab === 'terminal' ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                        color: activeDetailTab === 'terminal' ? '#60A5FA' : '#94A3B8',
                        border: activeDetailTab === 'terminal' ? '1px solid rgba(59, 130, 246, 0.3)' : 'none',
                        fontWeight: activeDetailTab === 'terminal' ? 700 : 500,
                        fontSize: '13px',
                      }}
                    >
                      Live Terminal
                    </button>
                    <button
                      style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        background: activeDetailTab === 'patch' ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                        color: activeDetailTab === 'patch' ? '#60A5FA' : '#94A3B8',
                        border: activeDetailTab === 'patch' ? '1px solid rgba(59, 130, 246, 0.3)' : 'none',
                        fontWeight: activeDetailTab === 'patch' ? 700 : 500,
                        fontSize: '13px',
                      }}
                    >
                      Proposed patch
                    </button>
                    <button
                      style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        background: activeDetailTab === 'sandbox' ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                        color: activeDetailTab === 'sandbox' ? '#60A5FA' : '#94A3B8',
                        border: activeDetailTab === 'sandbox' ? '1px solid rgba(59, 130, 246, 0.3)' : 'none',
                        fontWeight: activeDetailTab === 'sandbox' ? 700 : 500,
                        fontSize: '13px',
                      }}
                    >
                      Sandbox results
                    </button>
                  </div>

                  {/* Tab Content: REAL components */}
                  <div style={{ flex: 1 }}>
                    {activeDetailTab === 'terminal' && (
                      <TerminalStream logs={TERMINAL_LOGS} isRunning={false} runId="cmx1ux4x" />
                    )}

                    {activeDetailTab === 'patch' && (
                      <DiffCard patch={PATCH_DATA} repo="priyanshnihalani/heal-test" prNumber={1} />
                    )}

                    {activeDetailTab === 'sandbox' && (
                      <div style={{ background: '#1E293B', borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#34D399', fontWeight: 700, fontSize: '16px', marginBottom: '16px' }}>
                          <CheckCircle2 size={20} />
                          <span>Clean compilation, 0 syntax errors, 0 git whitespace issues on attempt 1.</span>
                        </div>
                        <div style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '8px' }}>Executed test suites in container:</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: '#0D1117', borderRadius: '8px', fontFamily: 'monospace', fontSize: '14px' }}>
                          <span style={{ color: '#F8FAFC' }}>index.js</span>
                          <span style={{ color: '#34D399', fontWeight: 600 }}>passed (2s)</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 4: GitHub PR View */}
          {isPrView && (
            <div style={{ flex: 1, background: '#0D1117', padding: '40px 60px', color: '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ padding: '6px 14px', borderRadius: '999px', background: '#238636', color: '#FFFFFF', fontWeight: 700, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <GitPullRequest size={16} /> Open
                </span>
                <h1 style={{ fontSize: '28px', fontWeight: 700, margin: 0 }}>
                  fix(ci): resolve syntax error in calculateDiscount #1
                </h1>
              </div>

              <div style={{ fontSize: '14px', color: '#8B949E' }}>
                priyanshnihalani wants to merge 1 commit into <code style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: '4px' }}>main</code> from <code style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: '4px' }}>soigne/fix-main-cmx1ux</code>
              </div>

              <div style={{ background: '#161B22', borderRadius: '12px', border: '1px solid #30363D', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <strong style={{ fontSize: '16px', color: '#58A6FF' }}>🤖 Soigné Autonomous Pull Request</strong>
                <p style={{ margin: 0, color: '#C9D1D9', lineHeight: '1.6', fontSize: '14px' }}>
                  Identified and resolved missing closing parenthesis on <code>index.js:7</code>. Verified inside container sandbox with zero regressions across all test suites.
                </p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ background: '#21262D', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', color: '#3FB950', border: '1px solid rgba(63, 185, 80, 0.3)' }}>
                    ✓ Sandbox Tests Passed (1.7s)
                  </span>
                  <span style={{ background: '#21262D', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', color: '#58A6FF' }}>
                    Gemini 2.5 Flash BYOK
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Mouse Cursor */}
          {!isOutro && <AnimatedCursor x={cursorX} y={cursorY} isClicking={isClicking} />}
        </div>
      </div>

      {/* SCENE 5: Grand Outro */}
      {isOutro && (
        <div
          style={{
            position: 'absolute',
            bottom: '70px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            animation: 'fadeIn 0.5s ease',
          }}
        >
          <div
            style={{
              fontSize: '56px',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              background: 'linear-gradient(135deg, #FFFFFF 40%, #94A3B8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px',
            }}
          >
            Soigné 🩺✨
          </div>
          <div style={{ fontSize: '22px', color: '#CBD5E1', marginBottom: '24px' }}>
            Autonomous Self-Healing CI/CD Platform for GitHub
          </div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 28px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#F8FAFC',
              fontSize: '18px',
              fontWeight: 600,
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
            }}
          >
            <Star size={20} color="#FBBF24" fill="#FBBF24" />
            <span>Open Source on GitHub: github.com/priyanshnihalani/soigne</span>
          </div>
        </div>
      )}
    </div>
  );
};
