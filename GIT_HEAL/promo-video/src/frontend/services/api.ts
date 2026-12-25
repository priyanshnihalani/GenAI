import type {
  Repo,
  Run,
  User,
  UserSettings,
  DashboardStats,
  DiffLine,
  TokenUsage,
  UsageRange,
  GeminiTextModel,
} from '../types';
import {
  DUMMY_USER,
  DUMMY_REPOS,
  DUMMY_MODELS,
  DUMMY_SETTINGS,
  getDummyRuns,
  getDummyStats,
  getDummyUsage,
  getPromoStage,
} from './promoData';

export function computeDiffCounts(lines: DiffLine[]): { additions: number; deletions: number } {
  let additions = 0;
  let deletions = 0;
  for (const line of lines) {
    if (line.type === 'add') additions++;
    else if (line.type === 'del') deletions++;
  }
  return { additions, deletions };
}

let inMemoryRepos = [...DUMMY_REPOS];
let inMemorySettings = { ...DUMMY_SETTINGS };

export const api = {
  auth: {
    async getSession(): Promise<{ user: User | null; isAuthenticated: boolean; hasConnectedRepos: boolean }> {
      return {
        user: DUMMY_USER,
        isAuthenticated: true,
        hasConnectedRepos: true,
      };
    },
    async login(user: User = DUMMY_USER): Promise<User> {
      return user;
    },
    async logout(): Promise<void> {
      // No-op in video promo
    },
  },

  repos: {
    async getAll(): Promise<Repo[]> {
      return inMemoryRepos;
    },
    async getConnected(): Promise<Repo[]> {
      return inMemoryRepos.filter((r) => r.monitored);
    },
    async connectRepos(repoIds: string[]): Promise<Repo[]> {
      inMemoryRepos = inMemoryRepos.map((r) => (repoIds.includes(r.id) ? { ...r, monitored: true } : r));
      return inMemoryRepos;
    },
    async disconnectRepo(repoId: string): Promise<Repo[]> {
      inMemoryRepos = inMemoryRepos.map((r) => (r.id === repoId ? { ...r, monitored: false } : r));
      return inMemoryRepos;
    },
    async toggleMonitoring(repoId: string, monitored: boolean): Promise<Repo> {
      inMemoryRepos = inMemoryRepos.map((r) => (r.id === repoId ? { ...r, monitored } : r));
      const found = inMemoryRepos.find((r) => r.id === repoId);
      if (!found) throw new Error('Repo not found');
      return found;
    },
    async getById(repoId: string): Promise<Repo | null> {
      return (
        inMemoryRepos.find(
          (r) => r.id === repoId || r.name === repoId || r.fullName.toLowerCase() === repoId.toLowerCase()
        ) || inMemoryRepos[0] || null
      );
    },
    async updateRepo(repoId: string, updates: Partial<Repo>): Promise<Repo> {
      inMemoryRepos = inMemoryRepos.map((r) =>
        r.id === repoId || r.fullName === repoId ? { ...r, ...updates } : r
      );
      const found = inMemoryRepos.find((r) => r.id === repoId || r.fullName === repoId);
      if (!found) throw new Error('Repo not found');
      return found;
    },
  },

  runs: {
    async getAll(filter?: { repo?: string; status?: string }): Promise<Run[]> {
      let list = getDummyRuns(getPromoStage());
      if (filter?.repo && filter.repo !== 'all') {
        list = list.filter((r) => r.repo === filter.repo);
      }
      if (filter?.status && filter.status !== 'all') {
        list = list.filter((r) => r.status.toLowerCase() === filter.status?.toLowerCase());
      }
      return list;
    },
    async getById(id: string): Promise<Run | null> {
      const all = getDummyRuns(getPromoStage());
      return all.find((r) => r.id === id) || all[0] || null;
    },
    async rerun(id: string): Promise<Run> {
      const all = getDummyRuns(getPromoStage());
      return all.find((r) => r.id === id) || all[0];
    },
    async dismiss(_id: string): Promise<void> {
      // No-op in video promo
    },
    async getStats(): Promise<DashboardStats> {
      return getDummyStats(getPromoStage());
    },
  },

  settings: {
    async getAvailableModels(_apiKey?: string): Promise<{ models: GeminiTextModel[] }> {
      return { models: DUMMY_MODELS };
    },
    async get(): Promise<UserSettings> {
      return inMemorySettings;
    },
    async update(patch: Partial<UserSettings>): Promise<UserSettings> {
      inMemorySettings = { ...inMemorySettings, ...patch };
      return inMemorySettings;
    },
    async deleteAllData(): Promise<void> {
      // No-op
    },
  },

  usage: {
    async getTokenUsage(range: UsageRange = { preset: 'today' }, _repoId?: string): Promise<TokenUsage> {
      return getDummyUsage(range, getPromoStage());
    },
    subscribeTokenUsage(cb: (usage: TokenUsage) => void, range: UsageRange = { preset: 'today' }): () => void {
      cb(getDummyUsage(range, getPromoStage()));
      return () => {};
    },
  },
};
