'use client';

import {
  getFirestore,
  onSnapshot,
  doc,
  collection,
  query,
  where,
  orderBy,
  limit,
  startAt,
  endAt,
  type DocumentData,
  type Query,
  type Firestore,
  type DocumentReference,
  type Unsubscribe,
} from 'firebase/firestore';

export {
  type DocumentData,
  type Query,
  type Firestore,
  type DocumentReference,
};

export function onDoc<T>(
  ref: DocumentReference,
  callback: (data: T | null) => void,
): Unsubscribe {
  return onSnapshot(doc(getFirestore(), ref.path), (doc) => {
    callback(doc.exists() ? (doc.data() as T) : null);
  });
}

export function onCollection<T>(
  ref: Query,
  callback: (data: T[]) => void,
): Unsubscribe {
  return onSnapshot(query(getFirestore(), ref.path), (snapshot) => {
    callback(snapshot.docs.map((doc) => doc.data() as T));
  });
}
