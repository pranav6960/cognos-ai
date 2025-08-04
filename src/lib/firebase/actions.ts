// src/lib/firebase/actions.ts
'use server';

import { auth } from '@/lib/firebase/server'; // Use server auth
import { firestore } from '@/lib/firebase/server'; // Use server firestore
import { FieldValue } from 'firebase-admin/firestore';

const GAME_COMPLETION_POINTS = 10;

/**
 * Updates the score for the currently authenticated user.
 * This is a server action and should only be called from server components or other server actions.
 */
export async function updateUserScore() {
  try {
    const sessionCookie = require('next/headers').cookies().get('session')?.value;
    if (!sessionCookie) {
      throw new Error('User not authenticated.');
    }

    const decodedToken = await auth.verifySessionCookie(sessionCookie, true);
    const userRef = firestore.collection('users').doc(decodedToken.uid);

    await userRef.update({
      score: FieldValue.increment(GAME_COMPLETION_POINTS),
    });

    return { success: true, message: `Added ${GAME_COMPLETION_POINTS} points.` };
  } catch (error: any) {
    console.error('Error updating user score:', error);
    return { success: false, error: error.message || 'An unknown error occurred.' };
  }
}
