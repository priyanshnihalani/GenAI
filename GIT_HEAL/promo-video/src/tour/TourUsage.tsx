import React from 'react';
import { BarChart3, Coins, Zap } from 'lucide-react';

export const TourUsage: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '1000px' }}>
      <div>
        <h1 style={{ fontSize: '26px', fontWeight: 800, margin: 0, color: '#F8FAFC' }}>
          Token Governance & Cost Analytics
        </h1>
        <p style={{ fontSize: '14px', color: '#94A3B8', marginTop: '6px' }}>
          Transparent LangChain usage_metadata recorded directly into PostgreSQL
        </p>
      </div>

      {/* Top 3 Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div style={{ background: '#1E293B', padding: '22px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>TODAY&apos;S CONSUMPTION</div>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#F8FAFC', marginTop: '8px' }}>1,570</div>
          <div style={{ fontSize: '12px', color: '#34D399', marginTop: '4px' }}>0.3% of 500,000 daily budget</div>
        </div>

        <div style={{ background: '#1E293B', padding: '22px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>AVG TOKENS PER HEALED RUN</div>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#60A5FA', marginTop: '8px' }}>1.6K</div>
          <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>Strict token efficiency</div>
        </div>

        <div style={{ background: '#1E293B', padding: '22px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>ESTIMATED API COST</div>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#34D399', marginTop: '8px' }}>$0.0003</div>
          <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>Google Gemini 2.5 Flash Tier</div>
        </div>
      </div>

      {/* Visual Token Meter */}
      <div
        style={{
          background: '#1E293B',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '24px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' }}>
          <span style={{ fontWeight: 700, color: '#F8FAFC' }}>Daily Quota Consumption</span>
          <span style={{ color: '#94A3B8' }}>1,570 / 500,000 tokens</span>
        </div>

        <div style={{ height: '12px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: '18%', height: '100%', background: 'linear-gradient(90deg, #3B82F6 0%, #10B981 100%)', borderRadius: '999px' }} />
        </div>

        <div style={{ display: 'flex', gap: '24px', marginTop: '20px', fontSize: '13px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#3B82F6' }} />
            <span style={{ color: '#CBD5E1' }}>Investigation (120 tokens)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#10B981' }} />
            <span style={{ color: '#CBD5E1' }}>Patch Synthesis (1,450 tokens)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
