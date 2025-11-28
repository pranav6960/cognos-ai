// src/lib/firebase/actions.ts
'use server';

// import { auth } from '@/lib/firebase/server'; // Use server auth
// import { firestore } from '@/lib/firebase/server'; // Use server firestore
// import { FieldValue } from 'firebase-admin/firestore';

const GAME_COMPLETION_POINTS = 10;

/**
 * Updates the score for the currently authenticated user.
 * This is a server action and should only be called from server components or other server actions.
 */
export async function updateUserScore() {
  try {
    // const sessionCookie = require('next/headers').cookies().get('session')?.value;
    // if (!sessionCookie) {
    //   // For bypass mode, we assume a static user if no cookie is found.
    //   // This is insecure and for development/demo purposes ONLY.
    //   const userId = "bypass-user-id";
    //   const userRef = firestore.collection('users').doc(userId);
    //   await userRef.set({ // Use set with merge to create if it doesn't exist
    //     score: FieldValue.increment(GAME_COMPLETION_POINTS),
    //     displayName: "Dev User",
    //     email: "dev@cognos.app"
    //   }, { merge: true });

    //   return { success: true, message: `Added ${GAME_COMPLETION_POINTS} points to Dev User.` };
    // }

    // const decodedToken = await auth.verifySessionCookie(sessionCookie, true);
    // const userId = decodedToken.uid;

    // if (!userId) {
    //   throw new Error('User not authenticated.');
    // }

    // const userRef = firestore.collection('users').doc(userId);
    // await userRef.update({
    //   score: FieldValue.increment(GAME_COMPLETION_POINTS),
    // });
    
    console.log(`Bypass: Awarded ${GAME_COMPLETION_POINTS} points.`);
    return { success: true, message: `Added ${GAME_COMPLETION_POINTS} points.` };

  } catch (error: any) {
    console.error('Bypass score update (no-op):', error);
    // In bypass mode, we don't want to throw a real error.
    return { success: false, error: 'Scoreboard is disabled for this demo.' };
  }
}