'use client';

import type { DateValue } from '@ark-ui/react';
import { useDatePickerContext } from '@ark-ui/react';

export function useCalendarWeeks(): DateValue[][] {
  return useDatePickerContext().weeks;
}
