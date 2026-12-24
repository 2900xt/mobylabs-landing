import Link from "next/link";
import Soundscape from "../components/Soundscape";

export default function Home() {
  return (
    <main className="mx-auto flex w-full min-h-[660px] max-w-6xl flex-1 flex-col justify-between px-6 pb-8 pt-12 sm:pt-16">
      <div className="enter">
        <h1 className="display max-w-[18ch] text-balance text-5xl leading-[0.98] sm:text-7xl">
          Ocean intelligence from sound
        </h1>
        <p className="mt-6 max-w-[50ch] text-sm text-muted sm:text-base">
          We&apos;re building passive acoustic monitoring that turns underwater
          sound into live data: what&apos;s out there, where, and when.
          We&apos;re starting with whale calls.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-block border border-accent bg-background px-5 py-3 text-sm text-foreground transition-colors hover:bg-accent hover:text-background active:translate-y-px"
        >
          Talk to us
        </Link>
      </div>

      <div className="flex justify-end">
        <Soundscape />
      </div>
    </main>
  );
}
