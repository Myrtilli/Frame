import { useSyncExternalStore } from 'react';
import { getAll, rate, setReview, subscribe, toggleWatchlist } from '@/storage/userData.js';

export default function useUserData() {
  const data = useSyncExternalStore(subscribe, getAll);

  return { ...data, rate, setReview, toggleWatchlist };
}
