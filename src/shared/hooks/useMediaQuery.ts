import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string): boolean {
  const mediaQueryList = window.matchMedia(query);

  return useSyncExternalStore(
    (onStoreChange) => {
      mediaQueryList.addEventListener('change', onStoreChange);

      return () => {
        mediaQueryList.removeEventListener('change', onStoreChange);
      };
    },
    () => mediaQueryList.matches,
    () => false,
  );
}
