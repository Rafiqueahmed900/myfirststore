
import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (role: 'user' | 'developer') => void;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isDeveloper: boolean;
  mfaVerified: boolean;
  verifyMFA: (code: string) => boolean;
  sessionExpiry: number | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Bank-grade: 30 minute session timeout
const SESSION_TIMEOUT = 30 * 60 * 1000; 

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [mfaVerified, setMfaVerified] = useState(false);
  const [sessionExpiry, setSessionExpiry] = useState<number | null>(null);

  const logout = useCallback(() => {
    setUser(null);
    setMfaVerified(false);
    setSessionExpiry(null);
    localStorage.removeItem('rbaystore_user');
    localStorage.removeItem('rbaystore_session_start');
  }, []);

  // Monitor Activity for Auto-Logout
  useEffect(() => {
    if (!user) return;

    const resetTimer = () => {
      const expiry = Date.now() + SESSION_TIMEOUT;
      setSessionExpiry(expiry);
      localStorage.setItem('rbaystore_session_start', Date.now().toString());
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keypress', resetTimer);
    
    const interval = setInterval(() => {
      if (Date.now() > (sessionExpiry || 0)) {
        logout();
      }
    }, 10000);

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keypress', resetTimer);
      clearInterval(interval);
    };
  }, [user, sessionExpiry, logout]);

  useEffect(() => {
    const savedUser = localStorage.getItem('rbaystore_user');
    const lastSession = localStorage.getItem('rbaystore_session_start');
    
    if (savedUser && lastSession) {
      const timeElapsed = Date.now() - parseInt(lastSession);
      if (timeElapsed < SESSION_TIMEOUT) {
        setUser(JSON.parse(savedUser));
        setSessionExpiry(Date.now() + (SESSION_TIMEOUT - timeElapsed));
      } else {
        logout();
      }
    }
  }, [logout]);

  const login = (role: 'user' | 'developer') => {
    const dummyUser: User = {
      id: crypto.randomUUID(),
      name: role === 'developer' ? 'Lead Architect' : 'Valued Customer',
      email: role === 'developer' ? 'admin@rbay.store' : 'client@rbay.store',
      role: role,
      provider: 'local'
    };
    setUser(dummyUser);
    setMfaVerified(role === 'user'); // Users bypass MFA in this demo, Developers need it
    setSessionExpiry(Date.now() + SESSION_TIMEOUT);
    localStorage.setItem('rbaystore_user', JSON.stringify(dummyUser));
    localStorage.setItem('rbaystore_session_start', Date.now().toString());
  };

  const loginWithGoogle = async () => {
    // In a real app, this would initiate the Google OAuth flow
    // and wait for the provider to return profile data
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const googleUser: User = {
          id: 'google-' + Math.random().toString(36).substr(2, 9),
          name: 'Premium Google User',
          email: 'user@gmail.com',
          role: 'user',
          provider: 'google',
          avatar: 'https://ui-avatars.com/api/?name=Premium+User&background=4338ca&color=fff'
        };
        setUser(googleUser);
        setMfaVerified(true);
        setSessionExpiry(Date.now() + SESSION_TIMEOUT);
        localStorage.setItem('rbaystore_user', JSON.stringify(googleUser));
        localStorage.setItem('rbaystore_session_start', Date.now().toString());
        resolve();
      }, 1500); // Simulate network latency
    });
  };

  const verifyMFA = (code: string) => {
    // Bank-grade: In prod, this hits a TOTP validation endpoint
    if (code === '123456') {
      setMfaVerified(true);
      return true;
    }
    return false;
  };

  const isAuthenticated = !!user;
  const isDeveloper = user?.role === 'developer';

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, logout, isAuthenticated, isDeveloper, mfaVerified, verifyMFA, sessionExpiry }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
