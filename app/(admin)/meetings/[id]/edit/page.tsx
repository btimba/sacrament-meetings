import MeetingForm from '@/components/MeetingForm';
import { deleteMeetingAction, updateMeeting } from '@/lib/actions';
import { getMeetingById } from '@/lib/meetings-db';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { Suspense } from 'react';
import type { ReactElement } from 'react';

interface EditMeetingPageProps {
  params: Promise<{ id: string }>;
}

export default function EditMeetingPage({
  params,
}: EditMeetingPageProps): ReactElement {
  return (
    <Suspense fallback={<p role="status">Loading meeting editor...</p>}>
      <EditMeetingContent params={params} />
    </Suspense>
  );
}

async function EditMeetingContent({
  params,
}: EditMeetingPageProps): Promise<ReactElement> {
  await connection();
  const { id } = await params;
  const meetingId = Number(id);
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(meetingId)) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <EditMeetingForm meetingId={meetingId} />
    </section>
  );
}

async function EditMeetingForm({
  meetingId,
}: {
  meetingId: number;
}): Promise<ReactElement> {
  const meeting = await getMeetingById(meetingId);
  if (!meeting) notFound();

  const updateAction = updateMeeting.bind(null, meetingId);
  const deleteAction = deleteMeetingAction.bind(null, meetingId);

  return (
    <>
      <h2 className="text-xl font-semibold text-slate-950">Edit meeting</h2>
      <MeetingForm
        action={updateAction}
        meeting={meeting}
        submitLabel="Save changes"
      />
      <form action={deleteAction}>
        <button
          type="submit"
          className="rounded-md border border-red-700 px-5 py-2 font-semibold text-red-800 hover:bg-red-50"
        >
          Delete meeting
        </button>
      </form>
    </>
  );
}
