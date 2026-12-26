import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#159447]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
        We couldn&apos;t find the page you requested
      </h1>
      <p className="mt-4 text-base text-slate-600">
        The link may have moved or the URL may contain a typo. You can return to
        the homepage, browse our services, or submit an enquiry.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#082F66] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#051e42]"
        >
          Go to Homepage
        </Link>
        <Link
          href="/services/"
          className="rounded-lg border border-[#082F66] px-5 py-2.5 text-sm font-semibold text-[#082F66] hover:bg-[#eef3f9]"
        >
          Explore Services
        </Link>
        <Link
          href="/contact/"
          className="rounded-lg bg-[#159447] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#107638]"
        >
          Get a Consultation
        </Link>
      </div>
    </section>
  );
}
