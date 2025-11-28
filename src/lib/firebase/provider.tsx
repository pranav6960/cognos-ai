// src/lib/firebase/provider.tsx
"use client";

// This file is intentionally left blank for the bypass demo.
// The authentication logic has been moved to src/hooks/use-auth.tsx
// to provide a mock authentication system without Firebase.

// If you want to re-enable Firebase authentication, you would:
// 1. Restore the content of this file with Firebase initialization and context providers.
// 2. Update src/app/layout.tsx to use the FirebaseProvider.
// 3. Update src/hooks/use-auth.tsx to use the real Firebase context instead of mock state.
// 4. Update src/components/auth/LoginForm.tsx to use real Firebase auth functions.
// 5. Restore src/lib/firebase/actions.ts to update scores in Firestore.

import React from 'react';

// An empty provider that does nothing, to avoid breaking the import in layout.
export const FirebaseProvider = ({ children }: { children: React.ReactNode }) => {
    return <>{children}</>;
};
