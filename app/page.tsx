import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 px-6 py-12 lg:grid-cols-2">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">
          Hermanus Ward
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Sacrament meetings
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
          Find upcoming meeting schedules and agendas, and prepare to worship
          together.
        </p>
        <Link
          href="/meetings"
          className="mt-7 inline-flex rounded-md bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          Browse meetings
        </Link>
      </section>

      <div className="relative min-h-[320px] overflow-hidden rounded-xl bg-slate-200 shadow-sm sm:min-h-[420px]">
        <Image
          src="/jesus_children.webp"
          alt="Jesus Christ surrounded by children"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-[center_32%]"
        />
      </div>
    </main>
  );
}
