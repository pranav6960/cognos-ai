// src/hooks/use-auth.tsx
"use client";

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth as useFirebaseAndAuth } from '@/lib/firebase/provider'; // Import the consolidated hook
import { Skeleton } from '@/components/ui/skeleton';

// Re-export the main hook for convenience if other files already use it
export const useAuth = useFirebaseAndAuth;

export const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading && pathname !== '/') return;

    if (user && pathname === '/') {
      router.push('/modules');
    }
    
    if (!user && pathname !== '/') {
      router.push('/');
    }
  }, [user, loading, router, pathname]);

  if (loading && pathname !== '/') {
     return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="flex flex-col items-center space-y-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-6 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
                <div className="pt-6 w-full space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </div>
        </div>
    );
  }

  if (!user && pathname !== '/') {
    return null;
  }
  
  if (user || pathname === '/') {
    return <>{children}</>;
  }
  
  return null;
};
