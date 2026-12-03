import { getMeetings } from '@/lib/meetings-db';
import type { ApiError, SacramentMeeting } from '@/lib/types';

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query')?.trim() ?? '';
  const rawPage = searchParams.get('page');
  const page = rawPage === null ? 1 : Number(rawPage);

  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    (rawPage !== null && !/^[1-9]\d*$/.test(rawPage))
  ) {
    const error: ApiError = { error: 'Page must be a positive integer.' };
    return Response.json(error, { status: 400 });
  }

  const meetings: SacramentMeeting[] = await getMeetings(query, page);
  return Response.json(meetings);
}
