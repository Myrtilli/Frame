import { useSyncExternalStore } from 'react';
import {
  getAll,
  rate,
  recordSwipe,
  restartSwipe,
  setReview,
  subscribe,
  toggleWatched,
  toggleWatchlist,
  undoSwipe,
} from '@/storage/userData.js';

export default function useUserData() {
  const data = useSyncExternalStore(subscribe, getAll);

  return {
    ...data,
    rate,
    recordSwipe,
    restartSwipe,
    setReview,
    toggleWatched,
    toggleWatchlist,
    undoSwipe,
  };
}
