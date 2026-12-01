'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CheckIcon } from '@/components/common/Icons';
import { FieldError } from '@/components/enquiry/useEnquirySubmit';
import { href } from '@/lib/routes';

type FieldProps = (name: string, idPrefix: string) => object;

const LINK = 'font-medium text-navy underline underline-offset-4 hover:text-accent';

/** Required "I accept the Privacy Policy and Terms & Conditions" checkbox of the enquiry forms
 *  (sent as `consent`; POST /api/enquiry/ checks it too). The links open in a new tab, so a
 *  half-filled form is kept. */
export function Consent({ idPrefix, errors, fieldProps }: { idPrefix: string; errors: Record<string, string>; fieldProps: FieldProps }) {
  const [on, setOn] = useState(false);
  return (
    <div className="grid gap-1.5 text-sm">
      {/* `!`: .check is unlayered CSS, so plain utilities can't override it */}
      <label className="check relative items-start! px-0! py-1! hover:bg-transparent!">
        <input type="checkbox" name="consent" value="1" required checked={on} onChange={(e) => setOn(e.target.checked)} className="sr-only" {...fieldProps('consent', idPrefix)} />
        <span className="check-box mt-px">{on && <CheckIcon />}</span>
        <span>
          I have read and accept the{' '}
          <Link className={LINK} href={href('/privacy-policy')} target="_blank" rel="noopener" prefetch={false}>
            Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
          </Link>{' '}
          and{' '}
          <Link className={LINK} href={href('/terms-and-conditions')} target="_blank" rel="noopener" prefetch={false}>
            Terms &amp; Conditions<span className="sr-only"> (opens in a new tab)</span>
          </Link>
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        </span>
      </label>
      <FieldError name="consent" idPrefix={idPrefix} errors={errors} />
    </div>
  );
}
