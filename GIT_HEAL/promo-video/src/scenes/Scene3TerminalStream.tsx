import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Terminal } from 'lucide-react';

interface LogLine {
  tag: string;
  color: string;
  text: string;
  frameTrigger: number;
}

const LOGS: LogLine[] = [
  { tag: '[DETECT]', color: '#38bdf8', text: 'Intercepted workflow_run failure for priyanshnihalani/heal-test (commit d134403)', frameTrigger: 10 },
  { tag: '[INVESTIGATE]', color: '#fbbf24', text: "Scraped CI log: SyntaxError: Unexpected token ';' on index.js:7", frameTrigger: 35 },
  { tag: '[WORKSPACE]', color: '#a78bfa', text: 'Cloned clean commit into isolated sandbox (.workspaces/cmx1ux4x)', frameTrigger: 65 },
  { tag: '[AI_ENGINE]', color: '#f472b6', text: 'Invoking Google Gemini 2.5 Flash (BYOK Direct API)', frameTrigger: 95 },
  { tag: '[TOOL]', color: '#34d399', text: 'read_workspace_file: inspected index.js (AST line context)', frameTrigger: 125 },
  { tag: '[PATCH]', color: '#60a5fa', text: 'Synthesized surgical patch across 1 file (1,450 tokens · 0 wasted context)', frameTrigger: 160 },
  { tag: '[DOCKER]', color: '#2dd4bf', text: 'Executing node --check index.js in container sandbox', frameTrigger: 195 },
];

export const Scene3TerminalStream: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  const pulse = Math.sin(frame * 0.15) * 0.2 + 0.8;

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
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
          Live Autonomous Execution Stream
        </h2>
        <p style={{ fontSize: '18px', color: '#94a3b8', marginTop: '8px' }}>
          Real-time Server-Sent Events (SSE) telemetry — zero polling latency
        </p>
      </div>

      {/* Terminal Window */}
      <div
        style={{
          transform: `scale(${windowScale})`,
          width: '1040px',
          height: '540px',
          background: '#0d1117',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Terminal Header */}
        <div
          style={{
            height: '46px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '13px', fontFamily: 'monospace' }}>
            <Terminal size={14} />
            <span>soigne-stream · run_cmx1ux4x</span>
          </div>

          {/* Live pulsing dot */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#22c55e',
                opacity: pulse,
                boxShadow: '0 0 10px #22c55e',
              }}
            />
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#22c55e', letterSpacing: '0.05em' }}>
              LIVE SSE
            </span>
          </div>
        </div>

        {/* Terminal Body */}
        <div
          style={{
            flex: 1,
            padding: '24px 28px',
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontSize: '15px',
            lineHeight: '1.8',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {LOGS.map((item, index) => {
            const isVisible = frame >= item.frameTrigger;
            if (!isVisible) return null;

            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  animation: 'fadeIn 0.2s ease',
                }}
              >
                <span
                  style={{
                    color: item.color,
                    fontWeight: 700,
                    fontSize: '13px',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}30`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.tag}
                </span>
                <span style={{ color: '#e2e8f0' }}>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
