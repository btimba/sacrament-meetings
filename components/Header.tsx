import NavLinks from './NavLinks';
import { connection } from 'next/server';

export default async function Header() {
  await connection();
  const date = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date());

  return (
    <header className="border-b border-slate-800 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-lg font-bold">Hermanus Ward Sacrament Meetings</p>
          <p className="text-sm text-slate-300">{date}</p>
        </div>
        <NavLinks
          className="p-0"
          links={[
            { label: 'Home', href: '/' },
            { label: 'Meetings', href: '/meetings' },
            { label: 'This Sunday', href: '/meetings/current' },
          ]}
        />
      </div>
    </header>
  );
}
