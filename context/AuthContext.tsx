
import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { Session, UserCredits } from '../types';

interface SecurityLog {
  id: string;
  event: string;
  time: string;
  status: 'success' | 'warning' | 'error';
  ip: string;
}

interface User {
  id: string;
  name: string;
  role: 'user' | 'admin';
  email: string;
  mfaEnabled: boolean;
  antiPhishingCode?: string;
  securityLogs: SecurityLog[];
  avatar?: string;
  sessions: Session[];
  credits: UserCredits;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (role: 'user' | 'admin', email?: string) => void;
  logout: () => void;
  updateSecurity: (updates: Partial<User>) => void;
  updateProfile: (updates: { name: string; email: string }) => void;
  updateAvatar: (avatarUrl: string) => void;
  addSecurityLog: (event: string, status: 'success' | 'warning' | 'error') => void;
  revokeSession: (sessionId: string) => void;
  isIdle: boolean;
  resetIdle: () => void;
  consumeCredits: (amount: number) => boolean;
  changePassword: (oldPass: string, newPass: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const IDLE_TIMEOUT = 15 * 60 * 1000;
const LOGOUT_TIMEOUT = 17 * 60 * 1000;

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cf_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('cf_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cf_user');
    }
  }, [user]);

  const logout = useCallback(() => {
    setUser(null);
    setIsIdle(false);
  }, []);

  const changePassword = async (oldPass: string, newPass: string): Promise<boolean> => {
    // Mock password change
    return new Promise((resolve) => {
      setTimeout(() => {
        addSecurityLog('Password Changed Successfully', 'success');
        resolve(true);
      }, 1000);
    });
  };

  useEffect(() => {
    if (!user) return;
    let warningTimer: any;
    let logoutTimer: any;
    const resetTimers = () => {
      setIsIdle(false);
      clearTimeout(warningTimer);
      clearTimeout(logoutTimer);
      warningTimer = setTimeout(() => setIsIdle(true), IDLE_TIMEOUT);
      logoutTimer = setTimeout(() => logout(), LOGOUT_TIMEOUT);
    };
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(e => document.addEventListener(e, resetTimers));
    resetTimers();
    return () => {
      events.forEach(e => document.removeEventListener(e, resetTimers));
      clearTimeout(warningTimer);
      clearTimeout(logoutTimer);
    };
  }, [user, logout]);

  const consumeCredits = (amount: number): boolean => {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.credits.remaining < amount) return false;
    
    setUser({
      ...user,
      credits: {
        ...user.credits,
        remaining: user.credits.remaining - amount
      }
    });
    return true;
  };

  const login = (role: 'user' | 'admin', email: string = 'user@creatorflow.ai') => {
    const mockUser: User = {
      id: role === 'admin' ? 'admin-1' : 'user-1',
      name: role === 'admin' ? 'Administrator' : 'Alex Creator',
      email: email,
      role: role,
      mfaEnabled: false,
      securityLogs: [
          { id: '1', event: 'Initial Login', time: new Date().toLocaleTimeString(), status: 'success', ip: '192.168.1.1' }
      ],
      avatar: 'https://picsum.photos/200',
      sessions: [
          { id: 's1', device: 'iPhone 15 Pro', browser: 'Safari', location: 'Dar es Salaam, TZ', lastActive: 'Now', isCurrent: true }
      ],
      credits: {
        remaining: role === 'admin' ? 99999 : 10,
        total: role === 'admin' ? 99999 : 10,
        lastReset: new Date().toISOString()
      }
    };
    setUser(mockUser);
  };

  const updateSecurity = (updates: Partial<User>) => user && setUser({ ...user, ...updates });
  const updateProfile = (updates: { name: string; email: string }) => user && setUser({ ...user, ...updates });
  const updateAvatar = (avatarUrl: string) => user && setUser({ ...user, avatar: avatarUrl });
  const addSecurityLog = (event: string, status: 'success' | 'warning' | 'error') => {
      if (!user) return;
      const newLog: SecurityLog = {
          id: Date.now().toString(),
          event,
          time: new Date().toLocaleTimeString(),
          status,
          ip: '127.0.0.1'
      };
      setUser({ ...user, securityLogs: [newLog, ...user.securityLogs] });
  };
  const revokeSession = (sessionId: string) => {
      if (!user) return;
      setUser({ ...user, sessions: user.sessions.filter(s => s.id !== sessionId) });
  };
  const resetIdle = () => setIsIdle(false);

  return (
    <AuthContext.Provider value={{ 
      user, isAdmin: user?.role === 'admin', login, logout, 
      updateSecurity, updateProfile, updateAvatar, addSecurityLog,
      revokeSession, isIdle, resetIdle, consumeCredits, changePassword
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within a LanguageProvider');
  return context;
};
