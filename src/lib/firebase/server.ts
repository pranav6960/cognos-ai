// src/lib/firebase/server.ts
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

// IMPORTANT: Path to your service account key file
// Download this from your Firebase Project Settings -> Service Accounts -> Generate new private key
// Store it securely and DO NOT commit it to your repository.
// Use environment variables to store the credentials.

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : undefined;

if (!getApps().length) {
  initializeApp({
    credential: serviceAccount ? cert(serviceAccount) : undefined,
  });
}

const auth = getAuth();
const firestore = getFirestore();

export { auth, firestore };
