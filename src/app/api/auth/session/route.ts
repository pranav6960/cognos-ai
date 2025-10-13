// src/app/api/auth/session/route.ts
import { auth } from '@/lib/firebase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// This file is kept for potential future use with server-side rendering strategies,
// but is currently not actively used in the main client-side authentication flow.

// POST request to create a session
export async function POST(request: Request) {
  const { idToken } = await request.json();

  if (!idToken) {
    return NextResponse.json({ error: 'ID token is required.' }, { status: 400 });
  }

  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days

  try {
    const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
    cookies().set('session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });
    return NextResponse.json({ status: 'success' });
  } catch (error) {
    console.error('Error creating session cookie:', error);
    return NextResponse.json({ error: 'Failed to create session.' }, { status: 401 });
  }
}

// DELETE request to clear the session
export async function DELETE() {
  cookies().delete('session');
  return NextResponse.json({ status: 'success' });
}
