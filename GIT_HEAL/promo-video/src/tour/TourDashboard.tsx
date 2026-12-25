import React from 'react';
import { GitBranch, GitCommit, CheckCircle2, Shield, ArrowUpRight } from 'lucide-react';

interface TourDashboardProps {
  isRowHovered?: boolean;
}

export const TourDashboard: React.FC<TourDashboardProps> = ({ isRowHovered = false }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, margin: 0, color: '#F8FAFC' }}>
            Autonomous CI/CD Overview
          </h1>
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
          <span>All 4 Repositories Healthy</span>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        <div style={{ background: '#1E293B', padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>REPOSITORIES MONITORED</div>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#F8FAFC', marginTop: '8px' }}>4</div>
        </div>

        <div style={{ background: '#1E293B', padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>FAILURES DETECTED (30D)</div>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#F8FAFC', marginTop: '8px' }}>18</div>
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
            boxShadow: '0 8px 24px rgba(37, 99, 235, 0.15)',
          }}
        >
          <div style={{ fontSize: '13px', color: '#60A5FA', fontWeight: 700 }}>AUTONOMOUS MERGE RATE</div>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#60A5FA', marginTop: '8px' }}>94%</div>
        </div>
      </div>

      {/* Recent Runs Table Card */}
      <div
        style={{
          background: '#1E293B',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#F8FAFC' }}>
            Recent Self-Healing Runs
          </h3>
          <span style={{ fontSize: '13px', color: '#94A3B8' }}>Showing latest executions</span>
        </div>

        <div>
          {/* Target Highlighted Row */}
          <div
            style={{
              padding: '20px 24px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
              background: isRowHovered ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
              borderLeft: isRowHovered ? '4px solid #3B82F6' : '4px solid transparent',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 700, fontSize: '15px', color: isRowHovered ? '#60A5FA' : '#F8FAFC' }}>
                  priyanshnihalani/heal-test
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#94A3B8' }}>
                  <GitBranch size={13} /> main
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#64748B', fontFamily: 'monospace' }}>
                  <GitCommit size={13} /> d134403
                </span>
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1' }}>
                feat: initial test repo with failing CI syntax
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  background: 'rgba(34, 197, 94, 0.15)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  color: '#4ADE80',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />
                <span>PR opened</span>
              </div>
              <span style={{ fontSize: '14px', color: '#94A3B8', fontWeight: 600 }}>42s</span>
            </div>
          </div>

          {/* Row 2 */}
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255, 255, 255, 0.04)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 700, fontSize: '15px', color: '#F8FAFC' }}>
                  priyanshnihalani/api-gateway
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#94A3B8' }}>
                  <GitBranch size={13} /> prod
                </span>
              </div>
              <div style={{ fontSize: '14px', color: '#94A3B8' }}>
                fix: resolve auth token refresh timeout
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ color: '#A78BFA', fontSize: '13px', fontWeight: 700 }}>● Merged</span>
              <span style={{ fontSize: '14px', color: '#94A3B8' }}>38s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
