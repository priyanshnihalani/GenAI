import React from 'react';
import { Series } from 'remotion';
import { Scene1Problem } from './scenes/Scene1Problem';
import { Scene2Interception } from './scenes/Scene2Interception';
import { Scene3TerminalStream } from './scenes/Scene3TerminalStream';
import { Scene4DiffTransformation } from './scenes/Scene4DiffTransformation';
import { Scene5SandboxVerify } from './scenes/Scene5SandboxVerify';
import { Scene6DeliveryOutro } from './scenes/Scene6DeliveryOutro';

export const MainVideo: React.FC = () => {
  return (
    <Series>
      {/* 1. The 7:30 PM Broken CI Pain (6s) */}
      <Series.Sequence durationInFrames={180}>
        <Scene1Problem />
      </Series.Sequence>

      {/* 2. Autonomous Interception & Guardrails (6s) */}
      <Series.Sequence durationInFrames={180}>
        <Scene2Interception />
      </Series.Sequence>

      {/* 3. Live SSE Streaming Terminal (8s) */}
      <Series.Sequence durationInFrames={240}>
        <Scene3TerminalStream />
      </Series.Sequence>

      {/* 4. Surgical Code Diff Transformation (7s) */}
      <Series.Sequence durationInFrames={210}>
        <Scene4DiffTransformation />
      </Series.Sequence>

      {/* 5. Isolated Sandbox Verification Gate (6.3s) */}
      <Series.Sequence durationInFrames={190}>
        <Scene5SandboxVerify />
      </Series.Sequence>

      {/* 6. Pull Request Delivery & Brand Outro (6.7s) */}
      <Series.Sequence durationInFrames={200}>
        <Scene6DeliveryOutro />
      </Series.Sequence>
    </Series>
  );
};
