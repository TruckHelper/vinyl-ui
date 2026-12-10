import type { DateValue } from '@ark-ui/react';

import { formatDateValue, parseStrictDateString } from '../calendar/utils';

export type DatePickerFormat = 'YYYY-MM-DD' | 'YYYY.MM.DD' | 'YYYY/MM/DD';

export const DATE_PICKER_POSITIONING = {
  placement: 'bottom-end',
  gutter: 4,
} as const;

export function formatInputDate(date: DateValue, format: DatePickerFormat) {
  return formatDateValue(date).replaceAll('-', format.charAt(4));
}

function toDateString(value: string) {
  const text = value.trim();
  if (/^\d{8}$/.test(text)) {
    return `${text.slice(0, 4)}-${text.slice(4, 6)}-${text.slice(6, 8)}`;
  }

  const match = /^(\d{4})([-./])(\d{1,2})\2(\d{1,2})$/.exec(text);
  if (!match) return undefined;

  const [, year, , month = '', day = ''] = match;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

export function parseDateString(value: string): DateValue | undefined {
  const text = toDateString(value);

  return text ? parseStrictDateString(text) : undefined;
}
