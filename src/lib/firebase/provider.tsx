// src/lib/firebase/provider.tsx
"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, onIdTokenChanged, type Auth, type User, connectAuthEmulator } from "firebase/auth";
import { getFirestore, type Firestore, doc, getDoc, setDoc, connectFirestoreEmulator } from "firebase/firestore";
import { Skeleton } from '@/components/ui/skeleton';
import type { AppUser } from '@/lib/types';
import { createSession, deleteSession } from '@/app/api/auth/session/route';


// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// --- Helper Function ---
async function createUserInFirestore(user: User, firestore: Firestore) {
  const userRef = doc(firestore, 'users', user.uid);
  const docSnap = await getDoc(userRef);
  if (!docSnap.exists()) {
    const userPayload: AppUser = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      avatarUrl: user.photoURL,
      score: 0,
    };
    await setDoc(userRef, userPayload);
  }
}


// --- Combined Context ---
interface FirebaseAndAuthContextType {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
  user: User | null;
  loading: boolean;
}

const FirebaseAndAuthContext = createContext<FirebaseAndAuthContextType>({
  app: null,
  auth: null,
  firestore: null,
  user: null,
  loading: true,
});


// --- Combined Provider ---
export const FirebaseProvider = ({ children }: { children: ReactNode }) => {
  const [app, setApp] = useState<FirebaseApp | null>(null);
  const [auth, setAuth] = useState<Auth | null>(null);
  const [firestore, setFirestore] = useState<Firestore | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. Initialize Firebase App and Connect to Emulators in Dev
  useEffect(() => {
    if (typeof window !== 'undefined' && firebaseConfig.apiKey) {
      const firebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
      const authInstance = getAuth(firebaseApp);
      const firestoreInstance = getFirestore(firebaseApp);
      
      // Connect to emulators in development
      if (process.env.NODE_ENV === 'development') {
        try {
            connectAuthEmulator(authInstance, 'http://127.0.0.1:9099', { disableWarnings: true });
            connectFirestoreEmulator(firestoreInstance, '127.0.0.1', 8080);
            console.log("Successfully connected to Firebase emulators.");
        } catch (error) {
            console.error("Error connecting to Firebase emulators:", error);
        }
      }

      setApp(firebaseApp);
      setAuth(authInstance);
      setFirestore(firestoreInstance);
    }
  }, []);

  // 2. Listen for Auth State Changes (depends on auth and firestore instances)
  useEffect(() => {
    // Only proceed if auth and firestore services are initialized
    if (!auth || !firestore) {
      setLoading(true);
      return;
    }

    const unsubscribe = onIdTokenChanged(auth, async (newUser) => {
      setUser(newUser);
      
      if (newUser) {
        await createUserInFirestore(newUser, firestore);
        const idToken = await newUser.getIdToken();
        await createSession(idToken);
      } else {
        await deleteSession();
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, firestore]);

  const contextValue = {
    app,
    auth,
    firestore,
    user,
    loading,
  };
  
  // Conditionally render loading state or children
  if (loading) {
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

  return (
    <FirebaseAndAuthContext.Provider value={contextValue}>
      {children}
    </FirebaseAndAuthContext.Provider>
  );
};


// --- Hooks for easy consumption ---
export const useFirebase = () => useContext(FirebaseAndAuthContext);
export const useAuth = () => {
    const { user, loading } = useContext(FirebaseAndAuthContext);
    return { user, loading };
};
export const useFirebaseAuth = () => useContext(FirebaseAndAuthContext).auth;
export const useFirestore = () => useContext(FirebaseAndAuthContext).firestore;
