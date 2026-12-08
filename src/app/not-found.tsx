import { Cta } from "@/components/shared/Cta";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-ink">
      <span
        aria-hidden
        className="type-display pointer-events-none absolute -right-[3vw] -bottom-[8vw] text-[42vw] leading-none text-bone/[0.04] select-none"
      >
        404
      </span>
      <div className="relative mx-auto w-full max-w-[90rem] px-6 pt-32 md:px-12 lg:px-20">
        <p className="kicker text-stone">Error 404 · Page not found</p>
        <h1 className="type-display mt-10 text-display-xl">
          Off the
          <br />
          <em className="text-red">field.</em>
        </h1>
        <p className="mt-8 max-w-md text-lg text-stone">This page doesn&apos;t exist.</p>
        <div className="mt-12">
          <Cta href="/">Back to the homepage</Cta>
        </div>
      </div>
    </section>
  );
}
