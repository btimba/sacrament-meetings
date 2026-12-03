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

  revalidatePath('/meetings');
  redirect('/meetings');
}

export async function updateMeeting(
  id: number,
  previousState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  void previousState;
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

  revalidatePath('/meetings');
  revalidatePath(`/meetings/${id}`);
  redirect('/meetings');
}

export async function deleteMeetingAction(id: number): Promise<void> {
  if (!isValidMeetingId(id)) notFound();

  let deleted: boolean;
  try {
    deleted = await deleteMeeting(id);
  } catch (error) {
    console.error('deleteMeetingAction failed:', error);
    throw new Error('Failed to delete the meeting. Please try again.');
  }

  if (!deleted) notFound();

  revalidatePath('/meetings');
  revalidatePath(`/meetings/${id}`);
  redirect('/meetings');
}
