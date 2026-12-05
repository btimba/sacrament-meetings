import Link from 'next/link';
import type { ReactElement } from 'react';
import { deleteMeetingAction } from '@/lib/actions';
import type { SacramentMeeting } from '@/lib/types';

interface MeetingCardProps {
  meeting: SacramentMeeting;
  canManage?: boolean;
}

function formatMeetingDate(date: string): string {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'full',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`));
}

export default function MeetingCard({
  meeting,
  canManage = false,
}: MeetingCardProps): ReactElement {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-blue-800">
        {formatMeetingDate(meeting.date)}
      </p>
      <h2 className="mt-2 text-xl font-bold capitalize text-slate-950">
        {meeting.meetingType} meeting
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Presiding: {meeting.presiding}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Link
          href={`/meetings/${meeting.id}`}
          className="inline-flex rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          View meeting agenda
        </Link>
        {canManage && (
          <>
            <Link
              href={`/dashboard/meetings/${meeting.id}/edit`}
              className="inline-flex rounded-md border border-blue-800 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Edit
            </Link>
            <form action={deleteMeetingAction.bind(null, meeting.id)}>
              <button
                type="submit"
                aria-label={`Delete meeting on ${meeting.date}`}
                className="inline-flex rounded-md border border-red-700 px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
              >
                Delete
              </button>
            </form>
          </>
        )}
      </div>
    </article>
  );
}
