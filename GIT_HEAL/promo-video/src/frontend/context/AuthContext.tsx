import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types';
import { DUMMY_USER } from '../services/promoData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  hasConnectedRepos: boolean;
  connectedReposCount: number;
  selectedRepo: string;
  setSelectedRepo: (repo: string) => void;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedRepo, setSelectedRepo] = useState<string>('all');

  const refreshSession = async () => {};
  const login = async () => {};
  const logout = async () => {};

  return (
    <AuthContext.Provider
      value={{
        user: DUMMY_USER,
        isAuthenticated: true,
        hasConnectedRepos: true,
        connectedReposCount: 4,
        selectedRepo,
        setSelectedRepo,
        isLoading: false,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
