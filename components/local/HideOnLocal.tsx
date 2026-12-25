"use client";

import { usePathname } from "next/navigation";

/** Local business pages carry the business's own identity, so the website's header and footer are left out. */
export function HideOnLocal({ children, also }: { children: React.ReactNode; also?: string }) {
  const path = usePathname();
  return path.startsWith("/local/") || path === also ? null : <>{children}</>;
}
