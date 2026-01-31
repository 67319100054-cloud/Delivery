'use client';

import { useState, useEffect, useMemo } from 'react';
import { type Query } from './client';
import { onSnapshot } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useCollection<T>(query: Query | null) {
  const firestore = useFirestore();
  const [data, setData] = useState<T[] | undefined>(undefined);
  const [error, setError] = useState<Error | undefined>(undefined);

  const memoizedQuery = useMemo(() => query, [query?.path, query?.where, query?.orderBy, query?.limit]);

  useEffect(() => {
    if (!memoizedQuery || !firestore) {
      setData(undefined);
      return;
    }

    const unsubscribe = onSnapshot(
      memoizedQuery,
      (snapshot) => {
        const docs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as T[];
        setData(docs);
        setError(undefined);
      },
      (err) => {
        console.error(`Error fetching collection at ${memoizedQuery.path}:`, err);
        setError(err);
        setData(undefined);
      }
    );

    return () => unsubscribe();
  }, [firestore, memoizedQuery]);

  return { data, loading: data === undefined, error };
}
