import Link from "next/link";

const specs = [
  ["Range", "7 mi"],
  ["Frequency", "50 to 500 hz"],
  ["Accuracy", "97.84%"],
  ["Power", "Solar"],
  ["Mount", "Anywhere"],
  ["Price", "$800–1,200"],
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 pb-[3vh] pt-4 sm:pb-[8vh] sm:pt-8">
      <div>
        <p className="label tick">Moby Labs</p>

        <h1 className="display text-6xl leading-[0.85] sm:text-8xl">Keiko 1</h1>

        <p className="mt-3 max-w-[52ch] text-sm text-muted sm:text-base">
          Keiko 1 is our SOTA acoustic monitor for vessels, fishing boats, and offshore compliance.

          We can track and localize 300+ whale species, integrating into your navigation display.
        </p>
      </div>

      <div className="mt-8">
        <dl className="grid grid-cols-2 gap-x-8 border-t border-rule sm:grid-cols-3">
          {specs.map(([key, value]) => (
            <div
              key={key}
              className="flex items-baseline justify-between gap-3 border-b border-rule py-2"
            >
              <dt className="label">{key}</dt>
              <dd
                className={`readout ${value === "TBD" ? "text-rule" : "text-foreground"}`}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
          <Link
            href="/contact"
            className="border-b border-accent pb-0.5 text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
          >
            Request a unit
          </Link>
          <a
            href="mailto:contact@mobylabs.org"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            contact@mobylabs.org
          </a>
        </div>
      </div>
    </main>
  );
}
