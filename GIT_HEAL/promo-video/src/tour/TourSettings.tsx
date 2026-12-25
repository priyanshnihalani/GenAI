import React from 'react';
import { Bot, Shield, Check, Code } from 'lucide-react';

interface TourSettingsProps {
  currentTestCommand?: string;
}

export const TourSettings: React.FC<TourSettingsProps> = ({
  currentTestCommand = 'npm test -- --bail',
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '1000px' }}>
      <div>
        <h1 style={{ fontSize: '26px', fontWeight: 800, margin: 0, color: '#F8FAFC' }}>
          Repository Automation Settings
        </h1>
        <p style={{ fontSize: '14px', color: '#94A3B8', marginTop: '6px' }}>
          priyanshnihalani/heal-test · Configured for closed-loop container verification
        </p>
      </div>

      {/* 1. Strategy Picker */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={{ fontSize: '14px', fontWeight: 700, color: '#CBD5E1' }}>
          Fix Delivery Strategy
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <div
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(37, 99, 235, 0.15)',
              border: '2px solid #2563EB',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ fontSize: '14px', color: '#F8FAFC' }}>Autonomous PR</strong>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={11} color="#FFFFFF" />
              </div>
            </div>
            <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0, lineHeight: '1.4' }}>
              Verifies patch in sandbox and opens a ready-to-merge Pull Request.
            </p>
          </div>

          <div
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: '#1E293B',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              opacity: 0.6,
            }}
          >
            <strong style={{ fontSize: '14px', color: '#CBD5E1' }}>Draft PR Only</strong>
            <p style={{ fontSize: '12px', color: '#64748B', margin: 0, lineHeight: '1.4' }}>
              Opens a GitHub Draft PR requiring human approval before CI review.
            </p>
          </div>

          <div
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: '#1E293B',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              opacity: 0.6,
            }}
          >
            <strong style={{ fontSize: '14px', color: '#CBD5E1' }}>Triage Comment Only</strong>
            <p style={{ fontSize: '12px', color: '#64748B', margin: 0, lineHeight: '1.4' }}>
              Posts root-cause diagnosis without branch creation.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Sandbox Test Command Override (The Star Feature!) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label style={{ fontSize: '14px', fontWeight: 700, color: '#CBD5E1' }}>
          Sandbox Test Command Override
        </label>

        <div
          style={{
            background: '#0D1117',
            border: '1px solid rgba(59, 130, 246, 0.5)',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.2)',
            borderRadius: '10px',
            padding: '14px 18px',
            fontFamily: 'monospace',
            fontSize: '15px',
            color: '#38BDF8',
          }}
        >
          {currentTestCommand}
        </div>

        {/* Multi-language preset quick-resume badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', color: '#64748B' }}>Quick Presets:</span>
          <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', fontSize: '12px', color: '#CBD5E1', fontFamily: 'monospace' }}>
            Node: npm test
          </span>
          <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(59,130,246,0.15)', border: '1px solid #3B82F6', fontSize: '12px', color: '#60A5FA', fontFamily: 'monospace' }}>
            Python: pytest -x
          </span>
          <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', fontSize: '12px', color: '#CBD5E1', fontFamily: 'monospace' }}>
            Go: go test ./...
          </span>
          <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', fontSize: '12px', color: '#CBD5E1', fontFamily: 'monospace' }}>
            Rust: cargo test
          </span>
          <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', fontSize: '12px', color: '#CBD5E1', fontFamily: 'monospace' }}>
            Java: mvn test
          </span>
        </div>
      </div>

      {/* 3. Gemini Reasoning Model Engine (BYOK) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <label style={{ fontSize: '14px', fontWeight: 700, color: '#CBD5E1' }}>
            Gemini Reasoning Model Engine (BYOK)
          </label>
          <span style={{ fontSize: '12px', color: '#34D399', fontWeight: 600 }}>● Auto-Failover Enabled on 429</span>
        </div>

        <div
          style={{
            background: '#1E293B',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#F8FAFC',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Bot size={18} color="#818CF8" />
            <span>gemini-2.5-flash (Google AI Studio Direct API)</span>
          </div>
          <span style={{ fontSize: '12px', color: '#94A3B8' }}>Dynamic Discovery Active</span>
        </div>
      </div>
    </div>
  );
};
