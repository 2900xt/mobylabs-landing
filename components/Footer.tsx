"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname && pathname.startsWith("/app")) return null;

  return (
    <footer className="mx-auto w-full max-w-2xl shrink-0 px-6 pb-6">
      <div className="label flex items-center justify-between gap-4 border-t border-rule pt-3">
        <span>Moby Labs, Copyright (c) 2026. All Rights Reserved.</span>
        <div className="flex gap-5">
          <Link href="/privacy" className="transition-colors hover:text-foreground">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-foreground">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
