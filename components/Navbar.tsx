"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  if (pathname && pathname.startsWith("/app")) return null;

  return (
    <nav className="mx-auto w-full max-w-2xl shrink-0 px-6 pt-6">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-60"
        >
          <Image
            src="/logo.png"
            alt=""
            width={22}
            height={22}
            priority
            className="shrink-0"
          />
          <span className="display text-lg leading-none">Moby Labs</span>
        </Link>
        <Link
          href="/contact"
          className={`label transition-colors ${
            pathname === "/contact" ? "text-foreground" : "hover:text-foreground"
          }`}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}
