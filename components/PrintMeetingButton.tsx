'use client';

export default function PrintMeetingButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
    >
      Print meeting
    </button>
  );
}
