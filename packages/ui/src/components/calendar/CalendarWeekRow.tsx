'use client';

import type { ComponentProps } from 'react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';

export type CalendarWeekRowProps = Omit<ComponentProps<typeof ArkDatePicker.TableRow>, 'asChild'>;

export function CalendarWeekRow(props: CalendarWeekRowProps) {
  return <ArkDatePicker.TableRow {...props} />;
}
