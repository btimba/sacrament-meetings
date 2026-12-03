'use client';

import { useActionState } from 'react';
import {
  initialMeetingFormState,
  type MeetingFormAction,
  type MeetingFormErrors,
  type MeetingFormValues,
} from '@/lib/meeting-form-schema';
import type { SacramentMeeting } from '@/lib/types';

interface MeetingFormProps {
  action: MeetingFormAction;
  meeting?: SacramentMeeting;
  submitLabel: string;
}

function getInitialValues(meeting?: SacramentMeeting): MeetingFormValues {
  return {
    date: meeting?.date ?? '',
    meetingType: meeting?.meetingType ?? 'regular',
    presiding: meeting?.presiding ?? '',
    conducting: meeting?.conducting ?? '',
    announcements: meeting?.announcements?.join('\n') ?? '',
    openingHymnNumber: meeting ? String(meeting.openingHymn.number) : '',
    openingHymnTitle: meeting?.openingHymn.title ?? '',
    openingPrayer: meeting?.openingPrayer ?? '',
    wardBusiness:
      meeting?.wardBusiness.map((item) => item.description).join('\n') ?? '',
    stakeBusiness: meeting?.stakeBusiness ?? false,
    sacramentHymnNumber: meeting ? String(meeting.sacramentHymn.number) : '',
    sacramentHymnTitle: meeting?.sacramentHymn.title ?? '',
    speakers:
      meeting?.speakers
        .map((speaker) => `${speaker.name} | ${speaker.topic} | ${speaker.type}`)
        .join('\n') ?? '',
    closingHymnNumber: meeting ? String(meeting.closingHymn.number) : '',
    closingHymnTitle: meeting?.closingHymn.title ?? '',
    closingPrayer: meeting?.closingPrayer ?? '',
  };
}

function FieldError({
  field,
  errors,
}: {
  field: keyof MeetingFormValues;
  errors: MeetingFormErrors;
}) {
  return (
    <p
      id={`${field}-error`}
      aria-live="polite"
      className="mt-1 min-h-5 text-sm text-red-700"
    >
      {errors[field]?.[0] ?? ''}
    </p>
  );
}

export default function MeetingForm({
  action,
  meeting,
  submitLabel,
}: MeetingFormProps) {
  const [state, formAction, pending] = useActionState(
    action,
    initialMeetingFormState
  );
  const values = state.values ?? getInitialValues(meeting);
  const controlClassName =
    'mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-950 shadow-sm focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700';
  const errorProps = (field: keyof MeetingFormValues) => ({
    'aria-invalid': Boolean(state.errors[field]?.length),
    'aria-describedby': `${field}-error`,
  });

  return (
    <>
      <p aria-live="polite" aria-atomic="true" className="text-sm text-red-700">
        {state.message}
      </p>

      <form
        key={state.values ? JSON.stringify(state.values) : 'initial'}
        action={formAction}
        noValidate
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="font-medium text-slate-800">
            Meeting date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={values.date}
            className={controlClassName}
            {...errorProps('date')}
          />
          <FieldError field="date" errors={state.errors} />
        </div>
        <div>
          <label htmlFor="meetingType" className="font-medium text-slate-800">
            Meeting type
          </label>
          <select
            id="meetingType"
            name="meetingType"
            required
            defaultValue={values.meetingType}
            className={controlClassName}
            {...errorProps('meetingType')}
          >
            <option value="regular">Regular</option>
            <option value="testimony">Testimony</option>
            <option value="stake">Stake</option>
            <option value="general">General</option>
            <option value="special">Special</option>
          </select>
          <FieldError field="meetingType" errors={state.errors} />
        </div>
        <div>
          <label htmlFor="presiding" className="font-medium text-slate-800">
            Presiding
          </label>
          <input
            id="presiding"
            name="presiding"
            required
            defaultValue={values.presiding}
            className={controlClassName}
            {...errorProps('presiding')}
          />
          <FieldError field="presiding" errors={state.errors} />
        </div>
        <div>
          <label htmlFor="conducting" className="font-medium text-slate-800">
            Conducting
          </label>
          <input
            id="conducting"
            name="conducting"
            required
            defaultValue={values.conducting}
            className={controlClassName}
            {...errorProps('conducting')}
          />
          <FieldError field="conducting" errors={state.errors} />
        </div>
      </div>

      <div>
        <label htmlFor="announcements" className="font-medium text-slate-800">
          Announcements
        </label>
        <textarea
          id="announcements"
          name="announcements"
          rows={3}
          defaultValue={values.announcements}
          className={controlClassName}
          {...errorProps('announcements')}
        />
        <FieldError field="announcements" errors={state.errors} />
        <p className="text-sm text-slate-600">Enter one announcement per line.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="openingHymnNumber"
            className="font-medium text-slate-800"
          >
            Opening hymn number
          </label>
          <input
            id="openingHymnNumber"
            name="openingHymnNumber"
            type="number"
            min="1"
            required
            defaultValue={values.openingHymnNumber}
            className={controlClassName}
            {...errorProps('openingHymnNumber')}
          />
          <FieldError field="openingHymnNumber" errors={state.errors} />
        </div>
        <div>
          <label
            htmlFor="openingHymnTitle"
            className="font-medium text-slate-800"
          >
            Opening hymn title
          </label>
          <input
            id="openingHymnTitle"
            name="openingHymnTitle"
            required
            defaultValue={values.openingHymnTitle}
            className={controlClassName}
            {...errorProps('openingHymnTitle')}
          />
          <FieldError field="openingHymnTitle" errors={state.errors} />
        </div>
      </div>

      <div>
        <label htmlFor="openingPrayer" className="font-medium text-slate-800">
          Opening prayer
        </label>
        <input
          id="openingPrayer"
          name="openingPrayer"
          required
          defaultValue={values.openingPrayer}
          className={controlClassName}
          {...errorProps('openingPrayer')}
        />
        <FieldError field="openingPrayer" errors={state.errors} />
      </div>

      <div>
        <label htmlFor="wardBusiness" className="font-medium text-slate-800">
          Ward business
        </label>
        <textarea
          id="wardBusiness"
          name="wardBusiness"
          rows={3}
          defaultValue={values.wardBusiness}
          className={controlClassName}
          {...errorProps('wardBusiness')}
        />
        <FieldError field="wardBusiness" errors={state.errors} />
        <p className="text-sm text-slate-600">Enter one item per line.</p>
      </div>

        <div>
          <label
            htmlFor="stakeBusiness"
            className="flex items-center gap-2 font-medium text-slate-800"
          >
            <input
              id="stakeBusiness"
              name="stakeBusiness"
              type="checkbox"
              defaultChecked={values.stakeBusiness}
            />
            Stake business
          </label>
        </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="sacramentHymnNumber"
            className="font-medium text-slate-800"
          >
            Sacrament hymn number
          </label>
          <input
            id="sacramentHymnNumber"
            name="sacramentHymnNumber"
            type="number"
            min="1"
            required
            defaultValue={values.sacramentHymnNumber}
            className={controlClassName}
            {...errorProps('sacramentHymnNumber')}
          />
          <FieldError field="sacramentHymnNumber" errors={state.errors} />
        </div>
        <div>
          <label
            htmlFor="sacramentHymnTitle"
            className="font-medium text-slate-800"
          >
            Sacrament hymn title
          </label>
          <input
            id="sacramentHymnTitle"
            name="sacramentHymnTitle"
            required
            defaultValue={values.sacramentHymnTitle}
            className={controlClassName}
            {...errorProps('sacramentHymnTitle')}
          />
          <FieldError field="sacramentHymnTitle" errors={state.errors} />
        </div>
      </div>

      <div>
        <label htmlFor="speakers" className="font-medium text-slate-800">
          Speakers and musical numbers
        </label>
        <textarea
          id="speakers"
          name="speakers"
          rows={4}
          defaultValue={values.speakers}
          className={controlClassName}
          aria-invalid={Boolean(state.errors.speakers?.length)}
          aria-describedby="speakers-hint speakers-error"
        />
        <FieldError field="speakers" errors={state.errors} />
        <p id="speakers-hint" className="text-sm text-slate-600">
          One per line: Name | topic | speaker or musical-number. The topic and
          type are optional; type defaults to speaker.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="closingHymnNumber"
            className="font-medium text-slate-800"
          >
            Closing hymn number
          </label>
          <input
            id="closingHymnNumber"
            name="closingHymnNumber"
            type="number"
            min="1"
            required
            defaultValue={values.closingHymnNumber}
            className={controlClassName}
            {...errorProps('closingHymnNumber')}
          />
          <FieldError field="closingHymnNumber" errors={state.errors} />
        </div>
        <div>
          <label
            htmlFor="closingHymnTitle"
            className="font-medium text-slate-800"
          >
            Closing hymn title
          </label>
          <input
            id="closingHymnTitle"
            name="closingHymnTitle"
            required
            defaultValue={values.closingHymnTitle}
            className={controlClassName}
            {...errorProps('closingHymnTitle')}
          />
          <FieldError field="closingHymnTitle" errors={state.errors} />
        </div>
      </div>

      <div>
        <label htmlFor="closingPrayer" className="font-medium text-slate-800">
          Closing prayer
        </label>
        <input
          id="closingPrayer"
          name="closingPrayer"
          required
          defaultValue={values.closingPrayer}
          className={controlClassName}
          {...errorProps('closingPrayer')}
        />
        <FieldError field="closingPrayer" errors={state.errors} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-blue-800 px-5 py-2 font-semibold text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? 'Saving...' : submitLabel}
      </button>
      </form>
    </>
  );
}
