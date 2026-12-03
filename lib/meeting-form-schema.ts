import { z } from 'zod';
import type { SpeakerItem } from './types';

const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required.`);

const hymnNumber = z
  .string()
  .trim()
  .regex(/^[1-9]\d*$/, 'Enter a positive hymn number.')
  .transform(Number)
  .refine(Number.isSafeInteger, 'Enter a valid hymn number.');

const date = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === value
  );
}, 'Enter a valid meeting date.');

const lineItems = (value: string) =>
  value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

const speakers = z.string().transform((value, context): SpeakerItem[] => {
  const parsedSpeakers: SpeakerItem[] = [];

  for (const [index, line] of lineItems(value).entries()) {
    const [name, topic = '', type = 'speaker', ...extra] = line
      .split('|')
      .map((part) => part.trim());

    if (
      !name ||
      extra.length > 0 ||
      (type !== 'speaker' && type !== 'musical-number')
    ) {
      context.addIssue({
        code: 'custom',
        message: `Line ${index + 1} must be Name | topic | speaker or musical-number.`,
      });
      continue;
    }

    parsedSpeakers.push({ name, topic, type });
  }

  return parsedSpeakers;
});

export const meetingFormSchema = z.object({
  date,
  meetingType: z
    .string()
    .pipe(
      z.enum(['testimony', 'regular', 'stake', 'general', 'special'], {
        error: 'Choose a valid meeting type.',
      })
    ),
  presiding: requiredText('Presiding'),
  conducting: requiredText('Conducting'),
  announcements: z.string().transform(lineItems),
  openingHymnNumber: hymnNumber,
  openingHymnTitle: requiredText('Opening hymn title'),
  openingPrayer: requiredText('Opening prayer'),
  wardBusiness: z.string().transform((value) =>
    lineItems(value).map((description) => ({ description }))
  ),
  stakeBusiness: z.boolean(),
  sacramentHymnNumber: hymnNumber,
  sacramentHymnTitle: requiredText('Sacrament hymn title'),
  speakers,
  closingHymnNumber: hymnNumber,
  closingHymnTitle: requiredText('Closing hymn title'),
  closingPrayer: requiredText('Closing prayer'),
});

export type MeetingFormValues = z.input<typeof meetingFormSchema>;
export type MeetingFormErrors = Partial<
  Record<keyof MeetingFormValues, string[]>
>;
export type MeetingFormData = z.output<typeof meetingFormSchema>;

export interface MeetingFormState {
  errors: MeetingFormErrors;
  message: string;
  values?: MeetingFormValues;
}

export type MeetingFormAction = (
  previousState: MeetingFormState,
  formData: FormData
) => Promise<MeetingFormState>;

export function getMeetingFormValues(formData: FormData): MeetingFormValues {
  const getText = (name: keyof MeetingFormValues): string => {
    const value = formData.get(name);
    return typeof value === 'string' ? value : '';
  };

  return {
    date: getText('date'),
    meetingType: getText('meetingType'),
    presiding: getText('presiding'),
    conducting: getText('conducting'),
    announcements: getText('announcements'),
    openingHymnNumber: getText('openingHymnNumber'),
    openingHymnTitle: getText('openingHymnTitle'),
    openingPrayer: getText('openingPrayer'),
    wardBusiness: getText('wardBusiness'),
    stakeBusiness: formData.get('stakeBusiness') === 'on',
    sacramentHymnNumber: getText('sacramentHymnNumber'),
    sacramentHymnTitle: getText('sacramentHymnTitle'),
    speakers: getText('speakers'),
    closingHymnNumber: getText('closingHymnNumber'),
    closingHymnTitle: getText('closingHymnTitle'),
    closingPrayer: getText('closingPrayer'),
  };
}

export const initialMeetingFormState: MeetingFormState = {
  errors: {},
  message: '',
};
