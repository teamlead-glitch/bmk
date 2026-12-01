import { cache } from 'react';
import { enquiryTypes, FOUNDED } from '@/static/data/company';

/* ---------- Company (homepage hero years, enquiry cards on Home, About and Contact) ---------- */

/** Full years since the founding date, by the calendar in Dubai (head office). Worked out when the
 *  page is rebuilt (ISR), so the number changes on the anniversary without a deploy. */
function yearsOfTrust(now = new Date()): number {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now); // YYYY-MM-DD
  const years = Number(today.slice(0, 4)) - Number(FOUNDED.slice(0, 4));
  return today.slice(5) < FOUNDED.slice(5) ? years - 1 : years;
}

export const getCompany = cache(async () => ({ years: yearsOfTrust(), enquiryTypes }));
