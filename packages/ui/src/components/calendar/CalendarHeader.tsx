'use client';

import type { ComponentProps } from 'react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { CalendarNextTrigger } from './CalendarNextTrigger';
import { CalendarPrevTrigger } from './CalendarPrevTrigger';
import { CalendarViewTrigger } from './CalendarViewTrigger';

const Container = styled(ArkDatePicker.ViewControl, {
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
});

export type CalendarHeaderProps = Omit<ComponentProps<typeof ArkDatePicker.ViewControl>, 'asChild'>;

export function CalendarHeader({ children, ...props }: CalendarHeaderProps) {
  return (
    <Container {...props}>
      {children ?? (
        <>
          <CalendarPrevTrigger />
          <CalendarViewTrigger />
          <CalendarNextTrigger />
        </>
      )}
    </Container>
  );
}
