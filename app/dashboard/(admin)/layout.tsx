import Link from 'next/link';
import type { ReactElement, ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

interface AdminLayoutProps {
  children: ReactNode;
}

export const instant = false;

export default async function AdminLayout({
  children,
}: AdminLayoutProps): Promise<ReactElement> {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8">
      <header className="mb-8 border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-950">
          Meeting administration
        </h1>
        <nav aria-label="Meeting administration" className="mt-4">
          <Link
            href="/dashboard/meetings"
            className="font-medium text-blue-800 underline underline-offset-4"
          >
            All meetings
          </Link>
          <Link
            href="/dashboard/meetings/new"
            className="ml-4 font-medium text-blue-800 underline underline-offset-4"
          >
            Create meeting
          </Link>
        </nav>
      </header>
      {children}
    </section>
  );
}
