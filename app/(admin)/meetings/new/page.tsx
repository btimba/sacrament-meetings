import MeetingForm from '@/components/MeetingForm';
import { createMeeting } from '@/lib/actions';
import type { ReactElement } from 'react';

export default function NewMeetingPage(): ReactElement {
  return (
    <section className="space-y-5">
      <h2 className="text-xl font-semibold text-slate-950">
        Create a meeting
      </h2>
      <MeetingForm action={createMeeting} submitLabel="Create meeting" />
    </section>
  );
}
