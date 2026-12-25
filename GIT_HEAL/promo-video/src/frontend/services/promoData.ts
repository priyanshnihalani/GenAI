import type {
  User,
  Repo,
  Run,
  DashboardStats,
  TokenUsage,
  UsageRange,
  UserSettings,
  GeminiTextModel,
  TerminalLogEntry,
} from '../types';

export const DUMMY_USER: User = {
  id: 'usr_priyansh',
  login: 'priyanshnihalani',
  name: 'Priyansh Nihalani',
  avatarUrl: 'https://avatars.githubusercontent.com/u/9919?s=120&v=4',
  email: 'priyansh@soigne.dev',
};

export const DUMMY_MODELS: GeminiTextModel[] = [
  { id: 'gemini-2.5-flash', displayName: 'Gemini 2.5 Flash', description: 'Fast, low-latency autonomous patch synthesis', inputTokenLimit: 1048576 },
  { id: 'gemini-2.5-pro', displayName: 'Gemini 2.5 Pro', description: 'Deep reasoning for complex multi-file regressions', inputTokenLimit: 2097152 },
  { id: 'gemini-2.0-flash', displayName: 'Gemini 2.0 Flash', description: 'High-throughput fallback model', inputTokenLimit: 1048576 },
  { id: 'gemini-1.5-pro', displayName: 'Gemini 1.5 Pro', description: 'Long-context fallback engine', inputTokenLimit: 2097152 },
];

export const DUMMY_REPOS: Repo[] = [
  {
    id: 'repo_heal_test',
    name: 'heal-test',
    fullName: 'priyanshnihalani/heal-test',
    language: 'JavaScript',
    isPrivate: false,
    monitored: true,
    hasWorkflows: true,
    lastCiStatus: 'failure',
    watchedBranches: 'main, dev',
    workflowFile: '.github/workflows/ci.yml',
    onlyWatchedBranches: true,
    autoFixMode: 'auto_pr',
    testCommand: 'npm test -- --bail',
    aiModel: 'gemini-2.5-flash',
    prPrefix: 'soigne/fix-',
    autoLabels: 'soigne-verified, automated-fix',
    envVars: [{ id: 'ev_1', key: 'NODE_ENV', value: 'test', isSecret: false }],
  },
  {
    id: 'repo_api_gw',
    name: 'api-gateway',
    fullName: 'priyanshnihalani/api-gateway',
    language: 'TypeScript',
    isPrivate: true,
    monitored: true,
    hasWorkflows: true,
    lastCiStatus: 'success',
    watchedBranches: 'main, production',
    workflowFile: '.github/workflows/test.yml',
    onlyWatchedBranches: true,
    autoFixMode: 'auto_pr',
    testCommand: 'pnpm test',
    aiModel: 'gemini-2.5-pro',
    prPrefix: 'soigne/fix-',
    autoLabels: 'soigne-verified',
    envVars: [],
  },
  {
    id: 'repo_ml_pipe',
    name: 'ml-pipeline',
    fullName: 'priyanshnihalani/ml-pipeline',
    language: 'Python',
    isPrivate: false,
    monitored: true,
    hasWorkflows: true,
    lastCiStatus: 'success',
    watchedBranches: 'main',
    workflowFile: '.github/workflows/pytest.yml',
    onlyWatchedBranches: true,
    autoFixMode: 'draft_pr',
    testCommand: 'pytest -x',
    aiModel: 'gemini-2.5-flash',
    prPrefix: 'soigne/fix-',
    autoLabels: 'soigne-verified, python',
    envVars: [],
  },
  {
    id: 'repo_pay_go',
    name: 'payment-engine',
    fullName: 'priyanshnihalani/payment-engine',
    language: 'Go',
    isPrivate: true,
    monitored: true,
    hasWorkflows: true,
    lastCiStatus: 'success',
    watchedBranches: 'main, release/*',
    workflowFile: '.github/workflows/go.yml',
    onlyWatchedBranches: true,
    autoFixMode: 'auto_pr',
    testCommand: 'go test ./... -v -failfast',
    aiModel: 'gemini-2.5-flash',
    prPrefix: 'soigne/fix-',
    autoLabels: 'soigne-verified',
    envVars: [],
  },
];

const ALL_TERMINAL_LOGS: TerminalLogEntry[] = [
  { line: '[DETECT] Intercepted workflow_run #46256797139 failure on priyanshnihalani/heal-test (main @ d134403)', level: 'info', timestamp: '2026-11-29T16:51:15.102Z' },
  { line: '[DETECT] Loop guard passed (author: priyanshnihalani) · Staleness check passed (HEAD == d134403)', level: 'info', timestamp: '2026-11-29T16:51:15.480Z' },
  { line: "[INVESTIGATE] Scraped CI logs: identified syntax_error in index.js:7 -> SyntaxError: Unexpected token ';'", level: 'warn', timestamp: '2026-11-29T16:51:18.210Z' },
  { line: '[WORKSPACE] Cloned clean repository snapshot into isolated sandbox (.workspaces/cmx1ux4x)', level: 'info', timestamp: '2026-11-29T16:51:20.045Z' },
  { line: '[AI_ENGINE] Connected to Google Gemini 2.5 Flash via BYOK (Direct API)', level: 'info', timestamp: '2026-11-29T16:51:21.112Z' },
  { line: '[TOOL] read_workspace_file("index.js") -> inspected lines 1-20', level: 'tool', timestamp: '2026-11-29T16:51:28.890Z' },
  { line: '[PATCH] edit_workspace_file("index.js") -> synthesized 1-line surgical AST fix (1,450 tokens)', level: 'success', timestamp: '2026-11-29T16:51:55.340Z' },
  { line: '[DOCKER] Running git diff --check && node --check index.js && npm test -- --bail', level: 'docker', timestamp: '2026-11-29T16:51:56.100Z' },
  { line: '[VERIFY] Container verification passed in 1703ms (0 syntax errors, all tests passing)', level: 'success', timestamp: '2026-11-29T16:51:57.803Z' },
  { line: '[DELIVERY] Pushed branch soigne/fix-main-cmx1ux & opened Pull Request #1 on GitHub', level: 'success', timestamp: '2026-11-29T16:51:59.500Z' },
];

export type PromoStage = 0 | 1 | 2 | 3 | 4;

export function getHeroRunAtStage(stage: PromoStage): Run {
  return {
    id: 'cmx1ux4x10000pcnmwjo2b92m',
    repo: 'priyanshnihalani/heal-test',
    branch: 'main',
    commitHash: 'd134403',
    commitMessage: 'feat: initial test repo with failing CI syntax',
    status: stage === 0 ? 'Detected' : stage === 1 ? 'Investigating' : stage === 2 ? 'Patching' : stage === 3 ? 'Verifying' : 'PR opened',
    createdAt: '2026-11-29T16:51:15.000Z',
    relativeTime: 'Just now',
    duration: stage === 4 ? '42s' : 'running...',
    prNumber: stage === 4 ? 1 : undefined,
    prUrl: stage === 4 ? 'https://github.com/priyanshnihalani/heal-test/pull/1' : undefined,
    githubRunUrl: 'https://github.com/priyanshnihalani/heal-test/actions/runs/46256797139',
    steps: [
      {
        name: 'Detect',
        status: stage === 0 ? 'in_progress' : 'completed',
        tokens: 0,
        summary: 'GitHub workflow_run failure intercepted on main',
      },
      {
        name: 'Investigate',
        status: stage < 1 ? 'pending' : stage === 1 ? 'in_progress' : 'completed',
        duration: stage > 1 ? '3s' : undefined,
        tokens: stage > 1 ? 120 : 0,
        summary: stage >= 1 ? "Identified syntax_error in `index.js`: SyntaxError: Unexpected token ';'" : undefined,
      },
      {
        name: 'Patch',
        status: stage < 2 ? 'pending' : stage === 2 ? 'in_progress' : 'completed',
        duration: stage > 2 ? '37s' : undefined,
        tokens: stage > 2 ? 1450 : 0,
        summary: stage >= 2 ? 'Generated surgical code patch across 1 file.' : undefined,
      },
      {
        name: 'Verify',
        status: stage < 3 ? 'pending' : stage === 3 ? 'in_progress' : 'completed',
        duration: stage > 3 ? '2s' : undefined,
        tokens: 0,
        summary: stage >= 3 ? 'Verification passed in 2s on attempt 1 (syntax & git clean)' : undefined,
      },
      {
        name: 'Open PR',
        status: stage < 4 ? 'pending' : 'completed',
        duration: stage === 4 ? '2s' : undefined,
        tokens: 0,
        summary: stage === 4 ? 'Pull Request #1 opened: https://github.com/priyanshnihalani/heal-test/pull/1' : undefined,
      },
    ],
    failingLog: [
      '> heal-test@1.0.0 test',
      '> node index.js',
      'file:///home/runner/work/heal-test/heal-test/index.js:7',
      '  return price - (price * (discountPercent / 100);',
      '                                               ^',
      "SyntaxError: Unexpected token ';'",
      '    at compileSourceTextModule (node:internal/modules/esm/utils:346:16)',
      '##[error]Process completed with exit code 1.',
    ],
    rootCause:
      stage >= 1
        ? "Identified a missing closing parenthesis in `index.js` on line 7 inside `calculateDiscount(price, discountPercent)`, causing Node.js ESM compilation to abort with `SyntaxError: Unexpected token ';'`."
        : 'Analyzing CI logs...',
    patch:
      stage >= 3
        ? {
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
              { type: 'context', code: '' },
            ],
          }
        : undefined,
    sandbox:
      stage >= 3
        ? {
            passed: true,
            summary: 'Clean compilation, 0 syntax errors, 0 git whitespace issues on attempt 1.',
            duration: '2s',
            testFiles: [
              { path: 'index.js (node --check & npm test)', passed: true, duration: '2s' },
            ],
          }
        : undefined,
    reasoningSteps:
      stage >= 2
        ? [
            {
              id: 'rs_1',
              title: 'Failure Log Diagnosis & Root Cause Identification',
              detail: "Identified syntax_error in index.js: SyntaxError: Unexpected token ';' on line 7.",
              status: 'passed',
              timestamp: 'Phase 1',
            },
            {
              id: 'rs_2',
              title: 'LLM Patch Synthesis with gemini-2.5-flash',
              detail: 'Synthesized surgical 1-line patch in 1 attempt using Gemini 2.5 Flash (1,450 tokens).',
              status: stage >= 3 ? 'passed' : 'info',
              timestamp: 'Phase 2',
            },
            ...(stage >= 3
              ? [
                  {
                    id: 'rs_3',
                    title: 'Docker Sandbox & Compiler Verification',
                    detail: 'Executed node --check index.js and npm test -- --bail. Passed in 1703ms.',
                    status: 'passed' as const,
                    timestamp: 'Phase 3',
                  },
                ]
              : []),
          ]
        : [],
    terminalLogs:
      stage === 0
        ? ALL_TERMINAL_LOGS.slice(0, 2)
        : stage === 1
        ? ALL_TERMINAL_LOGS.slice(0, 3)
        : stage === 2
        ? ALL_TERMINAL_LOGS.slice(0, 7)
        : stage === 3
        ? ALL_TERMINAL_LOGS.slice(0, 9)
        : ALL_TERMINAL_LOGS,
  };
}

export const HISTORICAL_RUNS: Run[] = [
  {
    id: 'run_hist_2',
    repo: 'priyanshnihalani/api-gateway',
    branch: 'production',
    commitHash: 'a4f891b',
    commitMessage: 'fix: resolve jwt token refresh race condition',
    status: 'Merged',
    createdAt: '2026-11-29T14:20:00.000Z',
    relativeTime: '2h ago',
    duration: '38s',
    prNumber: 42,
    prUrl: 'https://github.com/priyanshnihalani/api-gateway/pull/42',
    githubRunUrl: 'https://github.com/priyanshnihalani/api-gateway/actions/runs/9102',
    steps: [
      { name: 'Detect', status: 'completed', tokens: 0, summary: 'CI workflow failed on production' },
      { name: 'Investigate', status: 'completed', duration: '4s', tokens: 180, summary: 'TypeError in authMiddleware.ts:48' },
      { name: 'Patch', status: 'completed', duration: '28s', tokens: 2150, summary: 'Added null guard on decoded token payload' },
      { name: 'Verify', status: 'completed', duration: '4s', tokens: 0, summary: 'pnpm test passed (32/32 tests)' },
      { name: 'Open PR', status: 'completed', duration: '2s', tokens: 0, summary: 'PR #42 merged' },
    ],
    failingLog: ['FAIL src/middleware/authMiddleware.test.ts', "TypeError: Cannot read properties of undefined (reading 'sub')"],
    rootCause: 'Missing undefined check before accessing `decoded.sub` inside `verifyRefreshToken()`.',
    patch: {
      filePath: 'src/middleware/authMiddleware.ts',
      additions: 1,
      deletions: 1,
      lines: [
        { type: 'del', code: '-  return decoded.sub;' },
        { type: 'add', code: '+  return decoded?.sub ?? null;' },
      ],
    },
    sandbox: {
      passed: true,
      summary: 'All 32 Vitest test cases passed in sandbox.',
      duration: '4s',
      testFiles: [{ path: 'src/middleware/authMiddleware.test.ts', passed: true, duration: '4s' }],
    },
  },
  {
    id: 'run_hist_3',
    repo: 'priyanshnihalani/ml-pipeline',
    branch: 'main',
    commitHash: '8e21c04',
    commitMessage: 'feat: normalize batch tensor shape',
    status: 'Merged',
    createdAt: '2026-11-28T19:10:00.000Z',
    relativeTime: '1d ago',
    duration: '44s',
    prNumber: 19,
    prUrl: 'https://github.com/priyanshnihalani/ml-pipeline/pull/19',
    githubRunUrl: 'https://github.com/priyanshnihalani/ml-pipeline/actions/runs/8801',
    steps: [
      { name: 'Detect', status: 'completed', tokens: 0 },
      { name: 'Investigate', status: 'completed', duration: '5s', tokens: 210 },
      { name: 'Patch', status: 'completed', duration: '31s', tokens: 1840 },
      { name: 'Verify', status: 'completed', duration: '6s', tokens: 0 },
      { name: 'Open PR', status: 'completed', duration: '2s', tokens: 0 },
    ],
    failingLog: ['FAILED tests/test_normalize.py::test_empty_batch - ZeroDivisionError'],
    rootCause: 'Missing empty tensor check before computing variance in `normalize_batch()`.',
    patch: {
      filePath: 'src/preprocessing.py',
      additions: 2,
      deletions: 0,
      lines: [
        { type: 'add', code: '+    if len(batch) == 0:' },
        { type: 'add', code: '+        return batch' },
      ],
    },
    sandbox: {
      passed: true,
      summary: 'pytest -x passed 14/14 assertions.',
      duration: '6s',
      testFiles: [{ path: 'tests/test_normalize.py', passed: true, duration: '6s' }],
    },
  },
  {
    id: 'run_hist_4',
    repo: 'priyanshnihalani/payment-engine',
    branch: 'main',
    commitHash: '3b91a77',
    commitMessage: 'refactor: idempotency key validation',
    status: 'PR opened',
    createdAt: '2026-11-26T10:30:00.000Z',
    relativeTime: '3d ago',
    duration: '36s',
    prNumber: 7,
    prUrl: 'https://github.com/priyanshnihalani/payment-engine/pull/7',
    githubRunUrl: 'https://github.com/priyanshnihalani/payment-engine/actions/runs/7702',
    steps: [
      { name: 'Detect', status: 'completed', tokens: 0 },
      { name: 'Investigate', status: 'completed', duration: '3s', tokens: 140 },
      { name: 'Patch', status: 'completed', duration: '25s', tokens: 1320 },
      { name: 'Verify', status: 'completed', duration: '6s', tokens: 0 },
      { name: 'Open PR', status: 'completed', duration: '2s', tokens: 0 },
    ],
    failingLog: ['FAIL: TestIdempotencyCheck (expected nil, got ErrInvalidKey)'],
    rootCause: 'Trim whitespace on idempotency header before UUID validation in `validateKey()`.',
    patch: {
      filePath: 'pkg/idempotency/validator.go',
      additions: 1,
      deletions: 1,
      lines: [
        { type: 'del', code: '-  return uuid.Parse(key)' },
        { type: 'add', code: '+  return uuid.Parse(strings.TrimSpace(key))' },
      ],
    },
    sandbox: {
      passed: true,
      summary: 'go test ./... passed cleanly.',
      duration: '6s',
      testFiles: [{ path: 'pkg/idempotency/validator_test.go', passed: true, duration: '6s' }],
    },
  },
];

export function getDummyRuns(stage: PromoStage = 4): Run[] {
  return [getHeroRunAtStage(stage), ...HISTORICAL_RUNS];
}

export function getDummyStats(stage: PromoStage = 4): DashboardStats {
  const verified = stage === 4 ? 18 : 17;
  return {
    reposMonitored: 4,
    failuresDetected30d: 19,
    fixesVerified: verified,
    mergeRate: 94,
  };
}

export function getDummyUsage(range: UsageRange = { preset: 'today' }, stage: PromoStage = 4): TokenUsage {
  const heroTokens = stage >= 3 ? 1570 : stage === 2 ? 120 : 0;
  const usedToday = 4200 + heroTokens;
  const dailyLimit = 500000;
  const monthlyLimit = 5000000;
  const isToday = range.preset === 'today';
  const isMonth = range.preset === 'month';
  const totalUsed = isToday ? usedToday : 48320 + heroTokens;

  return {
    range: {
      from: '2026-11-23',
      to: '2026-11-29',
    },
    limit: {
      daily: dailyLimit,
      monthly: isMonth ? monthlyLimit : undefined,
    },
    used: totalUsed,
    remaining: isToday ? Math.max(0, dailyLimit - usedToday) : isMonth ? Math.max(0, monthlyLimit - totalUsed) : null,
    resetsAt: '2026-11-30T00:00:00.000Z',
    byDay: [
      { date: '2026-11-23', used: 5200, limit: dailyLimit },
      { date: '2026-11-24', used: 8400, limit: dailyLimit },
      { date: '2026-11-25', used: 4100, limit: dailyLimit },
      { date: '2026-11-26', used: 9600, limit: dailyLimit },
      { date: '2026-11-27', used: 6800, limit: dailyLimit },
      { date: '2026-11-28', used: 8450, limit: dailyLimit },
      { date: '2026-11-29', used: usedToday, limit: dailyLimit },
    ],
    byStage: [
      { stage: 'investigate', input: 4200, output: 1120 },
      { stage: 'patch', input: Math.round((totalUsed - 5320) * 0.78), output: Math.round((totalUsed - 5320) * 0.22) },
      { stage: 'critic', input: 0, output: 0 },
    ],
    byRepo: [
      { repo: 'priyanshnihalani/heal-test', used: heroTokens, runs: 1 },
      { repo: 'priyanshnihalani/api-gateway', used: 2330, runs: 1 },
      { repo: 'priyanshnihalani/ml-pipeline', used: 2050, runs: 1 },
      { repo: 'priyanshnihalani/payment-engine', used: 1460, runs: 1 },
    ],
  };
}

export const DUMMY_SETTINGS: UserSettings = {
  emailOnPrOpened: true,
  emailOnFixFailed: true,
  watchedBranches: 'main, master, release/*',
  onlyWatchedBranches: true,
  geminiApiKey: 'AIzaSyD98x••••••••SoigneBYOKKey',
  geminiModel: 'gemini-2.5-flash',
  dailyTokenLimit: 500000,
  pauseOnThresholdEnabled: true,
  pauseThresholdPercent: 90,
  emailOnTokenThreshold: true,
  envVars: [
    { id: 'env_1', key: 'NODE_ENV', value: 'test', isSecret: false },
  ],
};

// Synchronously read/write active scenario state for Remotion frame scrubbing
let activePromoStage: PromoStage = 4;
let activeRunDetailTab: 'terminal' | 'root_cause' | 'patch' | 'sandbox' | 'reasoning' = 'terminal';
let activePromoScrollY = 0;

export function setPromoStage(stage: PromoStage) {
  activePromoStage = stage;
}
export function getPromoStage(): PromoStage {
  return activePromoStage;
}
export function setPromoDetailTab(tab: 'terminal' | 'root_cause' | 'patch' | 'sandbox' | 'reasoning') {
  activeRunDetailTab = tab;
}
export function getPromoDetailTab() {
  return activeRunDetailTab;
}
export function setPromoScrollY(y: number) {
  activePromoScrollY = y;
}
export function getPromoScrollY() {
  return activePromoScrollY;
}
