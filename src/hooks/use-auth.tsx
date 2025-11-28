// src/hooks/use-auth.tsx
"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

// Mock user type for bypass
interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  score: number;
}

interface AuthContextType {
  user: MockUser | null;
  loading: boolean;
  score: number;
  login: (userInfo: { email: string; displayName: string }) => void;
  logout: () => void;
  addScore: (points: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// A custom hook to access the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// The provider component
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);

  // Check for a session storage value on initial load
  useEffect(() => {
    try {
      const storedUser = sessionStorage.getItem('cognos-bypass-user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setScore(parsedUser.score || 0);
      }
    } catch (e) {
      console.error("Could not parse user from session storage", e);
      sessionStorage.removeItem('cognos-bypass-user');
    }
    setLoading(false);
  }, []);

  const login = useCallback((userInfo: { email: string; displayName: string }) => {
    const mockUser: MockUser = {
      uid: 'bypass-user-id',
      email: userInfo.email,
      displayName: userInfo.displayName,
      score: 0,
    };
    setUser(mockUser);
    setScore(0); // Reset score on login
    sessionStorage.setItem('cognos-bypass-user', JSON.stringify(mockUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setScore(0);
    sessionStorage.removeItem('cognos-bypass-user');
  }, []);

  const addScore = useCallback((points: number) => {
    setScore(prevScore => {
      const newScore = prevScore + points;
      // Also update session storage if user exists
      if (user) {
        const updatedUser = { ...user, score: newScore };
        sessionStorage.setItem('cognos-bypass-user', JSON.stringify(updatedUser));
      }
      return newScore;
    });
  }, [user]);

  const value = { user, loading, score, login, logout, addScore };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


export const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return; // Wait until loading is false

    const isAuthPage = pathname === '/';
    
    // If we have a user and we are on the login page, redirect to modules
    if (user && isAuthPage) {
      router.push('/modules');
    }
    
    // If we don't have a user and we are NOT on the login page, redirect to login
    if (!user && !isAuthPage) {
      router.push('/');
    }

  }, [user, loading, router, pathname]);

  // While loading, show a skeleton UI on protected pages
  if (loading && pathname !== '/') {
     return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="flex flex-col items-center space-y-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-6 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
                <div className="pt-6 w-full max-w-md space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </div>
        </div>
    );
  }

  // If trying to access a protected page while logged out, return null to prevent flicker
  if (!user && pathname !== '/') {
    return null;
  }
  
  // If logged in, or on the public login page, show the content
  if (user || pathname === '/') {
    return <>{children}</>;
  }
  
  return null;
};
