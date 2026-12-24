import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms | Moby Labs",
  description: "The terms for using the Moby Labs website.",
};

export default function Terms() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-20 pt-12 sm:pt-16">
      <h1 className="display text-5xl leading-none sm:text-7xl">Terms</h1>
      <p className="mt-6 text-muted">Last updated December 24, 2026</p>

      <div className="prose">
        <section>
          <h2>Using this site</h2>
          <p>
            These terms cover mobylabs.org, the website of Moby Labs. By using
            the site you agree to them. If you don&apos;t agree, please
            don&apos;t use it. Use the site lawfully, and don&apos;t try to
            break it, overload it or get into parts that aren&apos;t public.
          </p>
        </section>

        <section>
          <h2>What we offer today</h2>
          <p>
            Our technology is in development. Nothing on this site is an offer
            to sell a product or service, or a promise about what one will do.
            Any future product or pilot will have its own written agreement.
          </p>
        </section>

        <section>
          <h2>Not for navigation or safety</h2>
          <p>
            The home page animation is simulated. It doesn&apos;t show real
            detections. Don&apos;t use anything on this site to navigate, to
            avoid marine animals or to meet a legal or permit requirement.
          </p>
        </section>

        <section>
          <h2>Our work</h2>
          <p>
            The text, design, code and images on this site belong to Moby Labs
            unless we say otherwise. You can link to the site and quote it with
            credit. Ask us before copying more than that. Code we publish
            elsewhere follows the license it comes with.
          </p>
        </section>

        <section>
          <h2>Messages you send us</h2>
          <p>
            Please don&apos;t send confidential information through the contact
            form. Our <a href="/privacy">privacy policy</a> covers how we handle
            your details.
          </p>
        </section>

        <section>
          <h2>Links to other sites</h2>
          <p>
            We link to papers, code and news on sites we don&apos;t run, and
            we aren&apos;t responsible for what&apos;s on them.
          </p>
        </section>

        <section>
          <h2>No warranty</h2>
          <p>
            The site is provided &quot;as is&quot;, without warranties of any
            kind, express or implied. We don&apos;t guarantee that it will
            always be available, accurate or free of errors.
          </p>
        </section>

        <section>
          <h2>Limit of liability</h2>
          <p>
            As far as the law allows, Moby Labs isn&apos;t liable for indirect,
            incidental, special or consequential damages that come from using
            this site or being unable to use it.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            We may update these terms. When we do, we&apos;ll change the date at
            the top of this page. Using the site after that means you accept the
            new terms.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms:{" "}
            <a href="mailto:contact@mobylabs.org">contact@mobylabs.org</a>
          </p>
        </section>
      </div>
    </main>
  );
}
