import { useSyncExternalStore } from 'react';

/** A store that never changes; pair it with differing client/server snapshots. */
export const subscribeNever = () => () => {};

/**
 * False in the prerendered HTML and during hydration, true from the first
 * client render after that (switched before paint). Lets a component render
 * the same markup as the build-time HTML first and browser-only state second.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
}
