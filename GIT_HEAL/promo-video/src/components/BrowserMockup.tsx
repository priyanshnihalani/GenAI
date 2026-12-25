import React from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Lock, LayoutDashboard, GitPullRequest, GitFork, BarChart3, Settings } from 'lucide-react';

interface BrowserMockupProps {
  url: string;
  activeNav?: 'dashboard' | 'prs' | 'repos' | 'usage' | 'settings';
  children: React.ReactNode;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  url,
  activeNav = 'dashboard',
  children,
}) => {
  return (
    <div
      style={{
        width: '1720px',
        height: '960px',
        background: '#0B0F17',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 30px 100px rgba(0, 0, 0, 0.75)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. Browser Chrome / Window Controls */}
      <div
        style={{
          height: '52px',
          background: '#0F172A',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: '16px',
        }}
      >
        {/* macOS Traffic Lights */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#EF4444' }} />
          <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#F59E0B' }} />
          <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#10B981' }} />
        </div>

        {/* Browser Nav Buttons */}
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
          <span>{url}</span>
        </div>

        <div style={{ width: '80px' }} />
      </div>

      {/* 2. Web App Body (Sidebar + Content Viewport) */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Floating Capsule Sidebar */}
        <div
          style={{
            width: '80px',
            background: '#0B0F17',
            borderRight: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '24px 0',
            gap: '24px',
          }}
        >
          {/* Logo */}
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 800,
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
              marginBottom: '12px',
            }}
          >
            S
          </div>

          {/* Navigation Icons */}
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: activeNav === 'dashboard' ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
              color: activeNav === 'dashboard' ? '#3B82F6' : '#64748B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LayoutDashboard size={20} />
          </div>

          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: activeNav === 'prs' ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
              color: activeNav === 'prs' ? '#3B82F6' : '#64748B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <GitPullRequest size={20} />
          </div>

          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: activeNav === 'repos' ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
              color: activeNav === 'repos' ? '#3B82F6' : '#64748B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <GitFork size={20} />
          </div>

          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: activeNav === 'usage' ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
              color: activeNav === 'usage' ? '#3B82F6' : '#64748B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <BarChart3 size={20} />
          </div>

          <div
            style={{
              marginTop: 'auto',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: activeNav === 'settings' ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
              color: activeNav === 'settings' ? '#3B82F6' : '#64748B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Settings size={20} />
          </div>
        </div>

        {/* Content Area */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0F172A',
            padding: '36px 48px',
            overflow: 'hidden',
            color: '#F8FAFC',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
