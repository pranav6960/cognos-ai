// src/hooks/use-auth.tsx
"use client";

import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { User, onIdTokenChanged } from 'firebase/auth';
import { useAuth as useFirebaseAuth, useFirestore } from '@/lib/firebase/provider'; // Use the new provider hooks
import { Skeleton } from '@/components/ui/skeleton';
import { setDoc, doc } from 'firebase/firestore';
import type { AppUser } from '@/lib/types';


interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

// Server action to handle session logic
async function handleSession(idToken: string | null) {
  // This function is now only for real authenticated users.
  if (!idToken) return;

  const response = await fetch('/api/auth/session', {
    method: idToken ? 'POST' : 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ idToken }),
  });
  return response.ok;
}

async function createUserInFirestore(user: User, firestore: any) {
    if (!firestore) return; // Guard against uninitialized firestore
    const userRef = doc(firestore, 'users', user.uid);
    const userPayload: AppUser = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        avatarUrl: user.photoURL,
        score: 0, // Initial score
    };
    // Use setDoc with merge:true to create or update, but not overwrite existing data if user logs in again.
    // This is useful if you manually add fields to the user doc in Firestore.
    await setDoc(userRef, userPayload, { merge: true });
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
      const idToken = newUser ? await newUser.getIdToken() : null;
      await handleSession(idToken);
      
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
    // If not on login page, and we are not loading, and there's no user, redirect to login
    if (!loading && !user && pathname !== '/') {
       // Exception for the temporary bypass
      if (pathname.startsWith('/modules')) {
        return;
      }
      router.push('/');
    }
     // Redirect to modules page after successful login if on the landing page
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

  // Allow access if:
  // 1. User is properly authenticated
  // 2. The user is on the login page
  // 3. The user is on a module page (temporary bypass)
  if (user || pathname === '/' || pathname.startsWith('/modules')) {
    return <>{children}</>;
  }

  // If loading is finished, user is not logged in, and not on an allowed page,
  // we don't render the children and rely on the useEffect to redirect.
  return null;
};
