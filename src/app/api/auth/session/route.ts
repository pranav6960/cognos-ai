// src/app/api/auth/session/route.ts
'use server';

import { auth } from '@/lib/firebase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days

export async function createSession(idToken: string) {
  try {
    const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
    cookies().set('session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });
    return { status: 'success' };
  } catch (error) {
    console.error('Error creating session cookie:', error);
    return { error: 'Failed to create session.' };
  }
}

export async function deleteSession() {
  cookies().delete('session');
  return { status: 'success' };
}


// POST request to create a session - can be used as a standalone route if needed
export async function POST(request: Request) {
  const { idToken } = await request.json();

  if (!idToken) {
    return NextResponse.json({ error: 'ID token is required.' }, { status: 400 });
  }
  
  const result = await createSession(idToken);

  if (result.error) {
     return NextResponse.json({ error: result.error }, { status: 401 });
  }

  return NextResponse.json({ status: 'success' });
}

// DELETE request to clear the session
export async function DELETE() {
  await deleteSession();
  return NextResponse.json({ status: 'success' });
}
