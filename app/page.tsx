import Link from 'next/link';

const services = [
  {
    title: 'Business websites',
    body: 'Fast, mobile-first sites that present your company clearly and convert visitors into enquiries.',
  },
  {
    title: 'Web & mobile apps',
    body: 'Custom tools for operations, customers and staff — built to work on Nigerian networks.',
  },
  {
    title: 'IT support',
    body: 'Setup, troubleshooting and ongoing support so your systems stay reliable.',
  },
  {
    title: 'Static site builder',
    body: 'Lightweight brochure sites for launches and campaigns when you need something online quickly.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-navy text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <p className="text-sm font-medium text-gold-soft">Hama Enterprise Ng</p>
            <h1 className="text-lg font-semibold tracking-tight">Hama Info Tech</h1>
          </div>
          <nav className="flex gap-4 text-sm">
            <a href="#services" className="hover:text-gold-soft">
              Services
            </a>
            <Link href="/request" className="rounded-md bg-gold px-3 py-1.5 font-medium text-navy">
              Request service
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-navy to-navy-light px-4 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm uppercase tracking-wider text-gold-soft">Info Tech division</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
              Websites, apps and IT support that keep your business moving
            </h2>
            <p className="mt-4 max-w-xl text-slate-200">
              We build and maintain digital systems for Hama Enterprise Ng and for clients who need
              practical, production-ready technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/request"
                className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-navy"
              >
                Start a service request
              </Link>
              <a
                href="#services"
                className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-medium"
              >
                View services
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-5xl px-4 py-14">
          <h3 className="text-2xl font-semibold text-navy">What we do</h3>
          <p className="mt-2 text-slate-600">
            Clear scope, clean delivery, and support after go-live.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h4 className="font-semibold text-navy">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-4 py-12">
          <div className="mx-auto max-w-5xl flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-navy">Need something built?</h3>
              <p className="mt-1 text-sm text-slate-600">
                Tell us what you need. We respond with scope and next steps.
              </p>
            </div>
            <Link
              href="/request"
              className="inline-flex rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white"
            >
              Open request form
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-100 px-4 py-8 text-sm text-slate-600">
        <div className="mx-auto max-w-5xl">
          <p className="font-medium text-navy">Hama Info Tech</p>
          <p className="mt-1">Division of Hama Enterprise Ng · CAC RC 8827959</p>
          <p className="mt-2">
            <a className="text-navy underline" href="https://hama-enterprise-ng.vercel.app/">
              Main company site
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
