import { getMeetingByDate } from '@/lib/meetings-db';
import { notFound, redirect } from 'next/navigation';
import { connection } from 'next/server';
import { Suspense } from 'react';
import type { ReactElement } from 'react';

export default function ThisSundayPage(): ReactElement {
  return (
    <Suspense
      fallback={<p role="status">Finding this Sunday&apos;s meeting...</p>}
    >
      <RedirectToThisSundayMeeting />
    </Suspense>
  );
}

async function RedirectToThisSundayMeeting(): Promise<never> {
  await connection();
  const today = new Date();
  const dayOfWeek = today.getDay();
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - dayOfWeek);
  const sundayDate = [
    sunday.getFullYear(),
    String(sunday.getMonth() + 1).padStart(2, '0'),
    String(sunday.getDate()).padStart(2, '0'),
  ].join('-');

  const meeting = await getMeetingByDate(sundayDate);
  if (!meeting) notFound();

  redirect(`/meetings/${meeting.id}`);
}
