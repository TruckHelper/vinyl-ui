'use client';

import type { ComponentProps } from 'react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

const View = styled(ArkDatePicker.View, {
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    _hidden: { display: 'none' },
  },
});

export type CalendarViewProps = Omit<ComponentProps<typeof ArkDatePicker.View>, 'asChild'>;

export function CalendarView(props: CalendarViewProps) {
  return <View {...props} />;
}
