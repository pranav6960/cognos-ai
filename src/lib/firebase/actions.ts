// src/lib/firebase/actions.ts
'use server';

import { auth } from '@/lib/firebase/server'; // Use server auth
import { firestore } from '@/lib/firebase/server'; // Use server firestore
import { FieldValue } from 'firebase-admin/firestore';

const GAME_COMPLETION_POINTS = 10;
const BYPASS_USER_ID = 'bypass-user-id'; // The static ID for the dev user

/**
 * Updates the score for the currently authenticated user.
 * This is a server action and should only be called from server components or other server actions.
 */
export async function updateUserScore() {
  let userId: string | null = null;
  try {
    // Try to get user from session cookie first
    const sessionCookie = require('next/headers').cookies().get('session')?.value;
    if (sessionCookie) {
      const decodedToken = await auth.verifySessionCookie(sessionCookie, true);
      userId = decodedToken.uid;
    } else {
      // If no cookie, fall back to the static bypass user ID for development
      console.log("No session cookie found, falling back to bypass user for score update.");
      userId = BYPASS_USER_ID;
    }

    if (!userId) {
      throw new Error('User not authenticated.');
    }

    const userRef = firestore.collection('users').doc(userId);
    
    // Ensure the user document exists before trying to update it, especially for the bypass user
    const userDoc = await userRef.get();
    if (!userDoc.exists) {
        console.log(`User document for ${userId} not found, creating it.`);
        await userRef.set({
            uid: userId,
            displayName: 'Dev User',
            email: 'dev@cognos.app',
            avatarUrl: 'https://placehold.co/100x100.png',
            score: 0
        });
    }

    await userRef.update({
      score: FieldValue.increment(GAME_COMPLETION_POINTS),
    });

    return { success: true, message: `Added ${GAME_COMPLETION_POINTS} points.` };
  } catch (error: any) {
    console.error('Error updating user score:', error);
    return { success: false, error: error.message || 'An unknown error occurred.' };
  }
}
