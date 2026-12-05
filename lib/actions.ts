'use server';

import { revalidatePath } from 'next/cache';
import { notFound, redirect } from 'next/navigation';
import {
  getMeetingFormValues,
  meetingFormSchema,
  type MeetingFormData,
  type MeetingFormState,
} from '@/lib/meeting-form-schema';
import {
  addMeeting,
  deleteMeeting,
  updateMeeting as updateMeetingInDb,
} from '@/lib/meetings-db';
import type { MeetingInput, SacramentMeeting } from '@/lib/types';
import { AuthError } from 'next-auth';
import { auth, signIn, signOut } from '@/auth';

async function requireAdministrator(): Promise<void> {
  const session = await auth();
  if (!session?.user) redirect('/login');
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === '23505'
  );
}

function duplicateMeetingDateState(
  values: MeetingFormState['values']
): MeetingFormState {
  return {
    message: 'Please correct the highlighted fields.',
    errors: { date: ['A meeting already exists on this date.'] },
    values,
  };
}

function toMeetingInput(data: MeetingFormData): MeetingInput {
  return {
    date: data.date,
    meetingType: data.meetingType,
    presiding: data.presiding,
    conducting: data.conducting,
    announcements: data.announcements,
    openingHymn: {
      number: data.openingHymnNumber,
      title: data.openingHymnTitle,
    },
    openingPrayer: data.openingPrayer,
    wardBusiness: data.wardBusiness,
    stakeBusiness: data.stakeBusiness,
    sacramentHymn: {
      number: data.sacramentHymnNumber,
      title: data.sacramentHymnTitle,
    },
    speakers: data.speakers,
    closingHymn: {
      number: data.closingHymnNumber,
      title: data.closingHymnTitle,
    },
    closingPrayer: data.closingPrayer,
  };
}

function validateMeetingForm(formData: FormData) {
  const values = getMeetingFormValues(formData);
  const parsed = meetingFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      valid: false as const,
      values,
      errors: parsed.error.flatten().fieldErrors ?? {},
    };
  }

  return {
    valid: true as const,
    values,
    data: toMeetingInput(parsed.data),
  };
}

function isValidMeetingId(id: number): boolean {
  return Number.isSafeInteger(id) && id > 0;
}

export async function createMeeting(
  previousState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  void previousState;
  await requireAdministrator();
  const result = validateMeetingForm(formData);

  if (!result.valid) {
    return {
      errors: result.errors,
      message: 'Please correct the highlighted fields.',
      values: result.values,
    };
  }

  try {
    await addMeeting(result.data);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return duplicateMeetingDateState(result.values);
    }
    console.error('createMeeting failed:', error);
    throw new Error('Failed to create the meeting. Please try again.');
  }

  revalidatePath('/dashboard/meetings');
  revalidatePath('/meetings');
  redirect('/dashboard/meetings');
}

export async function updateMeeting(
  id: number,
  previousState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  void previousState;
  await requireAdministrator();
  if (!isValidMeetingId(id)) notFound();

  const result = validateMeetingForm(formData);
  if (!result.valid) {
    return {
      errors: result.errors,
      message: 'Please correct the highlighted fields.',
      values: result.values,
    };
  }

  let meeting: SacramentMeeting | null;
  try {
    meeting = await updateMeetingInDb(id, result.data);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return duplicateMeetingDateState(result.values);
    }
    console.error('updateMeeting failed:', error);
    throw new Error('Failed to update the meeting. Please try again.');
  }

  if (!meeting) notFound();

  revalidatePath('/dashboard/meetings');
  revalidatePath('/meetings');
  revalidatePath(`/meetings/${id}`);
  redirect('/dashboard/meetings');
}

export async function deleteMeetingAction(id: number): Promise<void> {
  await requireAdministrator();
  if (!isValidMeetingId(id)) notFound();

  let deleted: boolean;
  try {
    deleted = await deleteMeeting(id);
  } catch (error) {
    console.error('deleteMeetingAction failed:', error);
    throw new Error('Failed to delete the meeting. Please try again.');
  }

  if (!deleted) notFound();

  revalidatePath('/dashboard/meetings');
  revalidatePath('/meetings');
  revalidatePath(`/meetings/${id}`);
  redirect('/dashboard/meetings');
}

export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/dashboard/meetings',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }

  return undefined;
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: '/' });
}