import { getMeetingById } from '@/lib/meetings-db';
import type { ApiError, SacramentMeeting } from '@/lib/types';

interface MeetingRouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(
  _request: Request,
  { params }: MeetingRouteContext
): Promise<Response> {
  const { id } = await params;
  const meetingId = Number(id);

  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(meetingId)) {
    const error: ApiError = { error: 'Invalid meeting ID.' };
    return Response.json(error, { status: 400 });
  }

  const meeting: SacramentMeeting | null = await getMeetingById(meetingId);
  if (!meeting) {
    const error: ApiError = { error: 'Meeting not found.' };
    return Response.json(error, { status: 404 });
  }

  return Response.json(meeting);
}
