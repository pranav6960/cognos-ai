// src/hooks/use-mobile.tsx
"use client";

import * as React from "react"
import { useIsClient } from './use-is-client';

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const isClient = useIsClient();
  const [isMobile, setIsMobile] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (!isClient) return;

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(mql.matches);
    };

    mql.addEventListener("change", onChange);
    setIsMobile(mql.matches); // Set initial value

    return () => mql.removeEventListener("change", onChange);
  }, [isClient]);

  // Return a default value during SSR
  if (!isClient) {
    return false;
  }

  return isMobile;
}
