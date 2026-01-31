'use client';

import { useState, useEffect, useMemo } from 'react';
import { type DocumentReference } from './client';
import { onSnapshot } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useDoc<T>(ref: DocumentReference | null) {
  const firestore = useFirestore();
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<Error | undefined>(undefined);
  
  const memoizedRef = useMemo(() => ref, [ref?.path]);

  useEffect(() => {
    if (!memoizedRef || !firestore) {
      setData(undefined);
      return;
    }

    const unsubscribe = onSnapshot(
      memoizedRef,
      (doc) => {
        if (doc.exists()) {
          setData({ ...doc.data(), id: doc.id } as T);
        } else {
          setData(undefined);
        }
        setError(undefined);
      },
      (err) => {
        console.error(`Error fetching document at ${memoizedRef.path}:`, err);
        setError(err);
        setData(undefined);
      }
    );

    return () => unsubscribe();
  }, [firestore, memoizedRef]);

  return { data, loading: data === undefined, error };
}
