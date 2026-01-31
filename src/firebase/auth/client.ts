'use client';

import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as signOutFirebase,
  type User,
} from 'firebase/auth';
import { doc, setDoc, getFirestore } from 'firebase/firestore';
import { getFirebaseApp } from '@/firebase';

export function onUserChanged(onChange: (user: User | null) => void) {
  const app = getFirebaseApp();
  const auth = getAuth(app);
  return onAuthStateChanged(auth, onChange);
}

export async function signInWithGoogle(): Promise<User> {
  const app = getFirebaseApp();
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    // Create or update user profile in Firestore
    const db = getFirestore(app);
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, {
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
    }, { merge: true });

    return user;
  } catch (error: any) {
    if (error.code === 'auth/popup-closed-by-user') {
      console.log('Sign-in popup closed by user.');
      throw new Error('Sign-in cancelled.');
    }
    console.error('Error during Google sign-in:', error);
    throw error;
  }
}

export async function signOut() {
  const app = getFirebaseApp();
  const auth = getAuth(app);
  return signOutFirebase(auth);
}
