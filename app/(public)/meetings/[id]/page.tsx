import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { cache, Suspense } from 'react';
import type { ReactElement } from 'react';
import { getMeetingById } from '@/lib/meetings-db';
import PrintMeetingButton from '@/components/PrintMeetingButton';

interface MeetingPageProps {
  params: Promise<{ id: string }>;
}

const fetchMeetingById = cache(async (id: string) => {
  if (!/^[1-9]\d*$/.test(id)) return null;

  const meetingId = Number(id);
  if (!Number.isSafeInteger(meetingId)) return null;

  return getMeetingById(meetingId);
});

function formatMeetingDate(date: string): string {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'full',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`));
}

export async function generateMetadata({
  params,
}: MeetingPageProps): Promise<Metadata> {
  const { id } = await params;
  const meeting = await fetchMeetingById(id);

  if (!meeting) {
    return {
      title: 'Meeting not found',
      description: 'The requested sacrament meeting agenda could not be found.',
    };
  }

  const meetingType =
    meeting.meetingType.charAt(0).toUpperCase() + meeting.meetingType.slice(1);
  const date = formatMeetingDate(meeting.date);

  return {
    title: `${meetingType} sacrament meeting`,
    description: `${meetingType} sacrament meeting agenda for ${date}. Presiding: ${meeting.presiding}.`,
  };
}

export default function MeetingPage({
  params,
}: MeetingPageProps): ReactElement {
  return (
    <Suspense fallback={<p role="status">Loading meeting agenda...</p>}>
      <MeetingContent params={params} />
    </Suspense>
  );
}

async function MeetingContent({
  params,
}: MeetingPageProps): Promise<ReactElement> {
  await connection();
  const { id } = await params;
  const meeting = await fetchMeetingById(id);
  if (!meeting) notFound();

  return (
    <article className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <p className="text-sm font-semibold text-blue-800">
          {formatMeetingDate(meeting.date)}
        </p>
        <h1 className="mt-2 text-3xl font-bold capitalize tracking-tight text-slate-950">
          {meeting.meetingType} meeting
        </h1>
        <dl className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
          <div>
            <dt className="inline font-semibold">Presiding: </dt>
            <dd className="inline">{meeting.presiding}</dd>
          </div>
          <div>
            <dt className="inline font-semibold">Conducting: </dt>
            <dd className="inline">{meeting.conducting}</dd>
          </div>
        </dl>
      </header>

      <section className="py-6">
        <h2 className="text-lg font-bold text-slate-950">Meeting agenda</h2>
        <ol className="mt-4 space-y-4 text-slate-800">
          <li>
            <span className="font-semibold">Opening hymn: </span>
            {meeting.openingHymn.title} (Hymn {meeting.openingHymn.number})
          </li>
          <li>
            <span className="font-semibold">Opening prayer: </span>
            {meeting.openingPrayer}
          </li>
          {meeting.wardBusiness.map((item, index) => (
            <li key={`ward-business-${index}`}>
              <span className="font-semibold">Ward business: </span>
              {item.description}
            </li>
          ))}
          {meeting.stakeBusiness && (
            <li>
              <span className="font-semibold">Stake business</span>
            </li>
          )}
          <li>
            <span className="font-semibold">Sacrament hymn: </span>
            {meeting.sacramentHymn.title} (Hymn {meeting.sacramentHymn.number})
          </li>
          {meeting.speakers.map((speaker) => (
            <li key={`${speaker.name}-${speaker.topic}-${speaker.type}`}>
              <span className="font-semibold">
                {speaker.type === 'speaker' ? 'Speaker: ' : 'Musical number: '}
              </span>
              {speaker.name}
              {speaker.topic && ` - ${speaker.topic}`}
            </li>
          ))}
          {meeting.announcements?.map((announcement) => (
            <li key={announcement}>
              <span className="font-semibold">Announcement: </span>
              {announcement}
            </li>
          ))}
          <li>
            <span className="font-semibold">Closing hymn: </span>
            {meeting.closingHymn.title} (Hymn {meeting.closingHymn.number})
          </li>
          <li>
            <span className="font-semibold">Closing prayer: </span>
            {meeting.closingPrayer}
          </li>
        </ol>
      </section>

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <PrintMeetingButton />
        <Link
          href="/meetings"
          className="inline-flex rounded-md border border-blue-800 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Back to meetings
        </Link>
      </div>
    </article>
  );
}
