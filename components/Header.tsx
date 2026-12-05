import NavLinks from './NavLinks';
import Link from 'next/link';
import { auth } from '@/auth';
import { SignOutButton } from './SignOutButton';
import { connection } from 'next/server';

export default async function Header() {
  await connection();
  const session = await auth();
  const date = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date());

  return (
    <header className="border-b border-slate-800 bg-slate-900 text-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-lg font-bold">Hermanus Ward Sacrament Meetings</p>
          <p className="text-sm text-slate-300">{date}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-2 sm:items-end">
          <div
            role="group"
            aria-label="Account actions"
            className="flex flex-wrap items-center gap-2 text-sm sm:justify-end"
          >
            {session?.user ? (
              <>
                <Link
                  href="/dashboard/meetings"
                  className="inline-flex min-h-11 items-center rounded-md px-3 font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Manage meetings
                </Link>
                <SignOutButton />
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex min-h-11 items-center rounded-md px-3 font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Admin sign in
              </Link>
            )}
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
      </div>
    </header>
  );
}
