// src/hooks/use-auth.tsx
"use client";

import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { User, onIdTokenChanged } from 'firebase/auth';
import { useAuth as useFirebaseAuth, useFirestore } from '@/lib/firebase/provider'; // Use the new provider hooks
import { Skeleton } from '@/components/ui/skeleton';
import { setDoc, doc, getDoc } from 'firebase/firestore';
import type { AppUser } from '@/lib/types';


interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

async function createUserInFirestore(user: User, firestore: any) {
    if (!firestore) return; // Guard against uninitialized firestore
    const userRef = doc(firestore, 'users', user.uid);
    
    // Check if the user document already exists before creating it
    const docSnap = await getDoc(userRef);
    if (!docSnap.exists()) {
        const userPayload: AppUser = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            avatarUrl: user.photoURL,
            score: 0, // Initial score
        };
        // Use setDoc to create the user document only if it doesn't exist
        await setDoc(userRef, userPayload);
    }
}


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const auth = useFirebaseAuth(); // Get auth from the provider
  const firestore = useFirestore(); // Get firestore from the provider

  useEffect(() => {
    if (!auth) {
        // If auth is not ready, we are still in a loading state.
        setLoading(true);
        return;
    }
    const unsubscribe = onIdTokenChanged(auth, async (newUser) => {
      setUser(newUser);
      setLoading(false);
      
      // Create user document in Firestore on first login
      if (newUser && firestore) {
        await createUserInFirestore(newUser, firestore);
      }
    });

    return () => unsubscribe();
  }, [auth, firestore]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export const AuthGate = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && pathname !== '/') {
      router.push('/');
    }
    
    if (!loading && user && pathname === '/') {
      router.push('/modules');
    }
  }, [user, loading, router, pathname]);

  if (loading) {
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

  // If we are on the login page OR we have a user, render the children.
  // Otherwise, the effect will handle the redirect.
  if (user || pathname === '/') {
    return <>{children}</>;
  }
  
  // Return null or a loader while redirecting
  return null;
};
