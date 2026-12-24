import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl shrink-0 px-6 pb-6">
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
