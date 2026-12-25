import React from 'react';
import { Terminal, Check, ExternalLink, CheckCircle2, RotateCw } from 'lucide-react';

interface TourRunDetailProps {
  activeTab?: 'terminal' | 'patch' | 'sandbox';
}

export const TourRunDetail: React.FC<TourRunDetailProps> = ({ activeTab = 'terminal' }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Breadcrumb & Actions Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '13px', color: '#94A3B8' }}>
          Dashboard &nbsp;/&nbsp; priyanshnihalani/heal-test &nbsp;/&nbsp; <span style={{ color: '#F8FAFC' }}>d134403</span>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              background: '#2563EB',
              borderRadius: '8px',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            <span>View PR on GitHub</span>
            <ExternalLink size={14} />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              color: '#E2E8F0',
              fontSize: '13px',
            }}
          >
            <RotateCw size={13} />
            <span>Re-run</span>
          </div>
        </div>
      </div>

      {/* Header Card */}
      <div
        style={{
          background: '#1E293B',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#94A3B8' }}>
            <span style={{ fontWeight: 700, color: '#F8FAFC' }}>priyanshnihalani/heal-test</span>
            <span>·</span>
            <span>main</span>
            <span>·</span>
            <span style={{ fontFamily: 'monospace' }}>d134403</span>
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#F8FAFC', margin: '6px 0 0 0' }}>
            feat: initial test repo with failing CI syntax
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              color: '#4ADE80',
              fontSize: '13px',
              fontWeight: 700,
            }}
          >
            ● PR opened
          </div>
          <span style={{ fontSize: '13px', color: '#94A3B8' }}>1h ago · <strong>42s</strong></span>
        </div>
      </div>

      {/* Two Column Layout: Left Timeline, Right Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px' }}>
        {/* Left Column: Healing Pipeline Timeline */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#F8FAFC' }}>Healing pipeline</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Step 1 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={13} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>Detect</div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Automated webhook interception</div>
              </div>
            </div>

            {/* Step 2 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={13} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>Investigate · 3s</div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>SyntaxError: Unexpected token &apos;;&apos;</div>
              </div>
            </div>

            {/* Step 3 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={13} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>Patch · 37s (1.5K tokens)</div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Gemini BYOK surgical code edit</div>
              </div>
            </div>

            {/* Step 4 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={13} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>Verify · 2s</div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Container AST & test checks clean</div>
              </div>
            </div>

            {/* Step 5 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={13} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>Open_PR · 2s</div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Pull Request #1 created on GitHub</div>
              </div>
            </div>
          </div>

          {/* Timeline Total Bottom Row */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: '16px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            <span style={{ color: '#94A3B8' }}>TOTAL</span>
            <span style={{ color: '#F8FAFC' }}>42s · 1.6K tokens</span>
          </div>
        </div>

        {/* Right Column: Tab View */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Tab Navigation */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '0 16px',
              gap: '8px',
            }}
          >
            <div
              style={{
                padding: '12px 16px',
                fontSize: '13px',
                fontWeight: activeTab === 'terminal' ? 700 : 500,
                color: activeTab === 'terminal' ? '#3B82F6' : '#94A3B8',
                borderBottom: activeTab === 'terminal' ? '2px solid #3B82F6' : '2px solid transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Terminal size={14} />
              <span>Live Terminal</span>
            </div>

            <div
              style={{
                padding: '12px 16px',
                fontSize: '13px',
                fontWeight: activeTab === 'patch' ? 700 : 500,
                color: activeTab === 'patch' ? '#3B82F6' : '#94A3B8',
                borderBottom: activeTab === 'patch' ? '2px solid #3B82F6' : '2px solid transparent',
              }}
            >
              Proposed patch
            </div>

            <div
              style={{
                padding: '12px 16px',
                fontSize: '13px',
                fontWeight: activeTab === 'sandbox' ? 700 : 500,
                color: activeTab === 'sandbox' ? '#3B82F6' : '#94A3B8',
                borderBottom: activeTab === 'sandbox' ? '2px solid #3B82F6' : '2px solid transparent',
              }}
            >
              Sandbox results
            </div>

            <div style={{ padding: '12px 16px', fontSize: '13px', color: '#94A3B8' }}>
              Agent reasoning
            </div>
          </div>

          {/* Tab Content Display */}
          <div style={{ padding: '24px', flex: 1 }}>
            {activeTab === 'terminal' && (
              <div
                style={{
                  background: '#0D1117',
                  borderRadius: '12px',
                  padding: '20px',
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  lineHeight: '1.8',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div><span style={{ color: '#38BDF8', fontWeight: 700 }}>[DETECT]</span> &nbsp;Manual re-run requested by developer</div>
                <div><span style={{ color: '#FBBF24', fontWeight: 700 }}>[INVESTIGATE]</span> Identified syntax_error in index.js: Unexpected token &apos;;&apos;</div>
                <div><span style={{ color: '#F472B6', fontWeight: 700 }}>[AI_ENGINE]</span> Synthesizing patch using Google Gemini (1,450 tokens)</div>
                <div><span style={{ color: '#34D399', fontWeight: 700 }}>[DOCKER]</span> Executed node --check index.js (clean AST)</div>
                <div><span style={{ color: '#4ADE80', fontWeight: 700 }}>[DELIVERY]</span> Pull Request #1 opened: https://github.com/.../pull/1</div>
              </div>
            )}

            {activeTab === 'patch' && (
              <div
                style={{
                  background: '#0D1117',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  overflow: 'hidden',
                  fontFamily: 'monospace',
                  fontSize: '14px',
                }}
              >
                <div style={{ padding: '10px 16px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#CBD5E1' }}>
                  index.js (+1, -1)
                </div>
                <div style={{ padding: '16px', lineHeight: '1.8' }}>
                  <div style={{ color: '#64748B' }}>@@ -4,7 +4,7 @@ export function calculateDiscount(price, discountPercent) &#123;</div>
                  <div style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#F87171' }}>- &nbsp;return price - (price * (discountPercent / 100);</div>
                  <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#4ADE80', fontWeight: 600 }}>+ &nbsp;return price - (price * (discountPercent / 100));</div>
                  <div style={{ color: '#64748B' }}>&nbsp; &#125;</div>
                </div>
              </div>
            )}

            {activeTab === 'sandbox' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 18px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: '#4ADE80',
                    fontSize: '14px',
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size={18} />
                  <span>Clean compilation, 0 syntax errors, 0 git whitespace issues on attempt 1.</span>
                </div>

                <div style={{ fontSize: '13px', color: '#94A3B8' }}>Executed test suites in container:</div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    fontFamily: 'monospace',
                    fontSize: '13px',
                  }}
                >
                  <span style={{ color: '#E2E8F0' }}>index.js</span>
                  <span style={{ color: '#4ADE80', fontWeight: 600 }}>passed (2s)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
