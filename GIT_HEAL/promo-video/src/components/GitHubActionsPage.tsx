import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  Menu,
  Search,
  Code,
  CircleDot,
  GitPullRequest,
  PlayCircle,
  Layout,
  BookOpen,
  ShieldAlert,
  LineChart,
  Settings,
  XCircle,
  Calendar,
  Clock,
  MoreHorizontal,
  ChevronDown,
  Bot,
} from 'lucide-react';

export const GitHubActionsPage: React.FC = () => {
  const frame = useCurrentFrame();

  // Gentle pulse on the failing workflow icon and row highlight
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.18);
  const rowSlide = interpolate(frame, [0, 18], [10, 0], { extrapolateRight: 'clamp' });
  const rowOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#0D1117',
        color: '#E6EDF3',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* 1. Top GitHub Global Header */}
      <div
        style={{
          backgroundColor: '#010409',
          borderBottom: '1px solid #30363D',
          padding: '12px 24px 0 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Left: Menu + Logo + Repo Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                border: '1px solid #30363D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#8B949E',
              }}
            >
              <Menu size={16} />
            </div>

            {/* Octocat Mark SVG */}
            <svg width="28" height="28" viewBox="0 0 16 16" fill="#F0F6FC">
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
              <span style={{ color: '#E6EDF3', fontWeight: 400 }}>priyanshnihalani</span>
              <span style={{ color: '#8B949E' }}>/</span>
              <span style={{ color: '#F0F6FC', fontWeight: 700 }}>heal-test</span>
            </div>
          </div>

          {/* Right: Search + Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '260px',
                height: '32px',
                borderRadius: '6px',
                border: '1px solid #30363D',
                background: '#0D1117',
                display: 'flex',
                alignItems: 'center',
                padding: '0 10px',
                gap: '8px',
                fontSize: '13px',
                color: '#8B949E',
              }}
            >
              <Search size={14} />
              <span>Type / to search</span>
            </div>
            <div
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 700,
                color: '#FFFFFF',
                border: '1px solid #30363D',
              }}
            >
              PN
            </div>
          </div>
        </div>

        {/* Repo Navigation Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          {[
            { icon: Code, label: 'Code', active: false },
            { icon: CircleDot, label: 'Issues', active: false },
            { icon: GitPullRequest, label: 'Pull requests', badge: '0', active: false },
            { icon: Bot, label: 'Agents', active: false },
            { icon: PlayCircle, label: 'Actions', active: true },
            { icon: Layout, label: 'Projects', active: false },
            { icon: BookOpen, label: 'Wiki', active: false },
            { icon: ShieldAlert, label: 'Security', active: false },
            { icon: LineChart, label: 'Insights', active: false },
            { icon: Settings, label: 'Settings', active: false },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '8px 12px 10px',
                  color: tab.active ? '#F0F6FC' : '#8B949E',
                  fontWeight: tab.active ? 600 : 400,
                  borderBottom: tab.active ? '2px solid #F78166' : '2px solid transparent',
                }}
              >
                <Icon size={15} color={tab.active ? '#F0F6FC' : '#8B949E'} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    style={{
                      fontSize: '12px',
                      padding: '1px 7px',
                      borderRadius: '999px',
                      background: 'rgba(110, 118, 129, 0.4)',
                      color: '#E6EDF3',
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Body: Left Sidebar + Workflow Runs Content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Sidebar */}
        <div
          style={{
            width: '320px',
            borderRight: '1px solid #30363D',
            padding: '24px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 12px',
              borderRadius: '6px',
              background: 'rgba(177, 186, 196, 0.12)',
              borderLeft: '3px solid #2F81F7',
              color: '#F0F6FC',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            <PlayCircle size={16} color="#E6EDF3" />
            <span>All workflows</span>
          </div>

          <div style={{ marginTop: '14px', padding: '0 12px', fontSize: '12px', fontWeight: 600, color: '#8B949E' }}>
            Workflows
          </div>
          <div style={{ padding: '7px 12px', fontSize: '14px', color: '#E6EDF3', borderRadius: '6px' }}>
            CI
          </div>
        </div>

        {/* Main Workflow Runs Area */}
        <div style={{ flex: 1, padding: '28px 36px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 600, margin: 0, color: '#F0F6FC' }}>
                All workflows
              </h1>
              <p style={{ fontSize: '14px', color: '#8B949E', margin: '4px 0 0 0' }}>
                Showing runs from all workflows
              </p>
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                background: '#21262D',
                border: '1px solid #30363D',
                fontSize: '13px',
                fontWeight: 600,
                color: '#E6EDF3',
              }}
            >
              New workflow
            </div>
          </div>

          {/* Search Bar */}
          <div
            style={{
              height: '36px',
              borderRadius: '6px',
              border: '1px solid #30363D',
              background: '#0D1117',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 12px',
              color: '#8B949E',
              fontSize: '14px',
            }}
          >
            <span>Search runs</span>
            <Search size={15} />
          </div>

          {/* Workflow Runs Table Box */}
          <div
            style={{
              borderRadius: '6px',
              border: '1px solid #30363D',
              overflow: 'hidden',
              background: '#0D1117',
            }}
          >
            {/* Table Header */}
            <div
              style={{
                background: '#161B22',
                padding: '12px 18px',
                borderBottom: '1px solid #30363D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '13px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <strong style={{ color: '#F0F6FC' }}>1 workflow run</strong>
                <span style={{ color: '#8B949E', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Auto-refresh: 30s <ChevronDown size={13} />
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '18px', color: '#8B949E' }}>
                {['Workflow', 'Event', 'Status', 'Branch', 'Actor'].map((f) => (
                  <span key={f} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {f} <ChevronDown size={13} />
                  </span>
                ))}
              </div>
            </div>

            {/* Failing Workflow Run Row */}
            <div
              style={{
                padding: '18px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: `rgba(248, 81, 73, ${0.06 * pulse})`,
                borderLeft: '3px solid #F85149',
                transform: `translateY(${rowSlide}px)`,
                opacity: rowOpacity,
              }}
            >
              {/* Left Info */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div
                  style={{
                    marginTop: '2px',
                    filter: `drop-shadow(0 0 ${10 * pulse}px rgba(248, 81, 73, 0.7))`,
                  }}
                >
                  <XCircle size={18} color="#F85149" />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#F0F6FC' }}>
                    feat: initial test repo with failing CI syntax
                  </div>
                  <div style={{ fontSize: '13px', color: '#8B949E' }}>
                    CI #1: Commit{' '}
                    <span style={{ color: '#58A6FF', textDecoration: 'underline', fontFamily: 'monospace' }}>
                      d134403
                    </span>{' '}
                    pushed by{' '}
                    <span style={{ color: '#58A6FF', textDecoration: 'underline' }}>priyanshnihalani</span>
                  </div>
                </div>
              </div>

              {/* Right Branch + Timestamp */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '180px' }}>
                <span
                  style={{
                    padding: '2px 10px',
                    borderRadius: '6px',
                    background: 'rgba(56, 139, 253, 0.15)',
                    color: '#58A6FF',
                    fontSize: '12px',
                    fontWeight: 600,
                    fontFamily: 'monospace',
                  }}
                >
                  main
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '28px', color: '#8B949E', fontSize: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={13} /> Today at 4:51 PM
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={13} /> 13s
                    </span>
                  </div>
                  <MoreHorizontal size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
