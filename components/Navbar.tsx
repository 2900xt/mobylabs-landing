"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const links = [
  { href: "/research", label: "Research" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="mx-auto w-full max-w-6xl shrink-0 px-6 pt-6">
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
        <div className="flex gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`label -my-3 py-3 transition-colors ${
                pathname === href ? "text-foreground" : "hover:text-foreground"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
