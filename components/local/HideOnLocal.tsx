"use client";

import { usePathname } from "next/navigation";

/** Local business pages carry the business's own identity, so the website's header and footer are left out. */
export function HideOnLocal({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/local/") ? null : <>{children}</>;
}
