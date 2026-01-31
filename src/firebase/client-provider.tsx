'use client';

import { FirebaseProvider, initializeFirebase } from '@/firebase/provider';
import { UserProvider } from '@/firebase/auth/use-user';

let app: ReturnType<typeof initializeFirebase>;

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!app) {
    app = initializeFirebase();
  }
  return (
    <FirebaseProvider {...app}>
      <UserProvider>{children}</UserProvider>
    </FirebaseProvider>
  );
}
