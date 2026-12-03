import Link from 'next/link';

export default function MeetingNotFound() {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold text-slate-950">Meeting not found</h1>
      <p className="text-slate-700">
        The requested meeting does not exist or has been deleted.
      </p>
      <Link
        href="/meetings"
        className="font-medium text-blue-800 underline underline-offset-4"
      >
        Return to meetings
      </Link>
    </section>
  );
}
