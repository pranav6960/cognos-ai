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
      // This is a more robust check for production.
      // In local dev with bypass, we might need another mechanism if cookies aren't set.
      // However, for real auth, this is the correct path.
      throw new Error('User not authenticated. No session cookie found.');
    }

    const decodedToken = await auth.verifySessionCookie(sessionCookie, true);
    const userId = decodedToken.uid;

    if (!userId) {
      throw new Error('User not authenticated.');
    }

    const userRef = firestore.collection('users').doc(userId);
    await userRef.update({
      score: FieldValue.increment(GAME_COMPLETION_POINTS),
    });

    return { success: true, message: `Added ${GAME_COMPLETION_POINTS} points.` };
  } catch (error: any) {
    console.error('Error updating user score:', error);
    // Avoid exposing detailed internal errors to the client
    const clientMessage = error.message.includes('User not authenticated')
      ? 'You must be logged in to update your score.'
      : 'An unknown error occurred while updating the score.';
    return { success: false, error: clientMessage };
  }
}
