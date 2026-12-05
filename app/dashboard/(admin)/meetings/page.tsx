import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';
import MeetingCard from '@/components/MeetingCard';
import { MeetingSearch } from '@/components/MeetingSearch';
import Pagination from '@/components/Pagination';
import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';
import type { ReactElement } from 'react';

interface DashboardMeetingsPageProps {
  searchParams: Promise<{
    query?: string | string[];
    page?: string | string[];
  }>;
}

export default function DashboardMeetingsPage({
  searchParams,
}: DashboardMeetingsPageProps): ReactElement {
  return (
    <Suspense fallback={<p role="status">Loading meeting administration...</p>}>
      <DashboardMeetingsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function DashboardMeetingsContent({
  searchParams,
}: DashboardMeetingsPageProps): Promise<ReactElement> {
  await connection();
  const session = await auth();
  if (!session?.user) redirect('/login');

  const params = await searchParams;
  const rawQuery = Array.isArray(params.query)
    ? params.query[0] ?? ''
    : params.query ?? '';
  const query = rawQuery.trim();
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const requestedPage = Number(rawPage ?? '1');
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, page),
    getMeetingsTotalPages(query),
  ]);

  return (
    <section>
      <header className="mb-6">
        <h2 className="text-xl font-semibold text-slate-950">
          Manage meetings
        </h2>
        <p className="mt-2 text-slate-600">
          Create, edit, or delete meeting schedules.
        </p>
      </header>
      <div className="mb-6">
        <MeetingSearch />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {meetings.map((meeting) => (
          <MeetingCard key={meeting.id} meeting={meeting} canManage />
        ))}
      </div>
      {meetings.length === 0 && (
        <p className="mt-6 text-center text-slate-600">
          No meetings match your search.
        </p>
      )}
      <Pagination totalPages={totalPages} />
    </section>
  );
}
