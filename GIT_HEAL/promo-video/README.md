# Soigné Exact Website End-to-End Promo (Remotion)

This directory renders the **exact Soigné web application** (`git_heal_fe`) inside [Remotion](https://www.remotion.dev/) using deterministic step-by-step dummy data—zero custom replacement UI.

## Composition: `SoigneExactWebsitePromo` (50 Seconds @ 30 FPS / 1080p)

1. **0s – 5s | Real GitHub Actions Failure Screenshot** (`github-failure.png`)
   - Shows `priyanshnihalani/heal-test` failing CI at commit `d134403` (`feat: initial test repo with failing CI syntax`).
2. **5s – 13s | Exact `DashboardPage` (`/dashboard`)**
   - Full crisp-light `AppShell` + `FloatingSidebar`, autonomous daemon status banner, stat cards, `HealingVelocityChart`, `LatestPrSpotlight`, `RepoHealthWidget`, `SandboxFleetWidget`, `RootCauseWidget`, and Live Activity list starting at stage `Detected`.
3. **13s – 31s | Exact `RunDetailPage` (`/runs/cmx1ux4x10000pcnmwjo2b92m`)**
   - Real-time step progression across `PipelineTimeline` & `TerminalStream`:
     - `Investigating` ➔ `Patching` ➔ `Verifying` ➔ `PR opened` (`42s · 1.6K tokens`).
   - Animated cursor switches through `Root cause`, `Proposed patch` (`DiffCard`), and `Sandbox results`.
4. **31s – 36.7s | Exact `HealedPrsPage` (`/prs`)**
   - KPI cards and verified PRs across JavaScript, TypeScript, Python, and Go.
5. **36.7s – 43s | Exact `RepoSettingsPage` (`/repos/repo_heal_test/settings`)**
   - Fix Automation Strategy, Sandbox Test Command Override (`npm test -- --bail`), and Gemini BYOK model selector.
6. **43s – 48s | Exact `UsagePage` (`/usage`)**
   - Token quota telemetry, daily bar chart, and stage breakdown.
7. **48s – 50s | Closing Card**
   - Soigné logo & `github.com/priyanshnihalani/soigne`.

## How to Preview & Render

```bash
cd d:\genAI\GIT_HEAL\promo-video

# Open interactive Remotion Studio in your browser
npm start

# Render 1080p MP4 to promo-video/out/soigne-website-promo.mp4
npm run render
```

> Note: On first run, `npm run render` downloads `chrome-headless-shell` from `remotion.media` outside the sandbox.
