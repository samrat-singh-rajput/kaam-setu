import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, WorkerProfile } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  workerProfile: WorkerProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User, workerProfile?: WorkerProfile) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('kaamsetu_token'));
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchMe = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setUser(res.data.user);
            if (res.data.workerProfile) {
              setWorkerProfile(res.data.workerProfile);
            }
          }
        } catch (err) {
          console.warn('Session expired or invalid, logging out.');
          logout();
        }
      }
      setLoading(false);
    };
    fetchMe();
  }, [token]);

  const login = (newToken: string, newUser: User, newWorkerProfile?: WorkerProfile) => {
    localStorage.setItem('kaamsetu_token', newToken);
    setToken(newToken);
    setUser(newUser);
    if (newWorkerProfile) setWorkerProfile(newWorkerProfile);
  };

  const logout = () => {
    localStorage.removeItem('kaamsetu_token');
    setToken(null);
    setUser(null);
    setWorkerProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, workerProfile, token, isAuthenticated: !!token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
