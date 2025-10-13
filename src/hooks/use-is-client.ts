// src/hooks/use-is-client.ts
"use client";

import { useState, useEffect } from 'react';

/**
 * A custom hook that returns `true` once the component has mounted on the client.
 * This is useful for preventing server-side rendering of client-only components
 * and avoiding hydration mismatches.
 *
 * @returns {boolean} `true` if the component is running on the client, otherwise `false`.
 */
export function useIsClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}
