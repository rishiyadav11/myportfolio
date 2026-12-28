"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Transparent sticky bar with a fade behind it so content can scroll underneath.
 * It takes no space in the flow. Case studies carry their own bar, so it hides there.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (/^\/work\/.+/.test(pathname)) return null;
  return (
    <header className="pointer-events-none sticky top-0 z-40 h-(--header-h) before:absolute before:inset-x-0 before:top-0 before:-bottom-6 before:-z-10 before:bg-linear-to-b before:from-bg before:from-40% before:to-transparent">
      {children}
    </header>
  );
}
