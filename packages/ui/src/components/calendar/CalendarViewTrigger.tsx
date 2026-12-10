'use client';

import type { ComponentProps } from 'react';
import { DatePicker as ArkDatePicker, useDatePickerContext } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

const ViewTrigger = styled(ArkDatePicker.ViewTrigger, {
  base: {
    textStyle: 'button.medium-normal',
    padding: '12',
    border: 'none',
    borderRadius: '8',
    backgroundColor: 'transparent',
    color: 'text.default',
    textAlign: 'center',
    cursor: 'pointer',
    _hover: { backgroundColor: 'layout.bg-light-gray' },
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'layout.highlight-line',
      outlineOffset: '2px',
    },
    _disabled: {
      backgroundColor: 'transparent',
      color: 'text.disable',
      cursor: 'not-allowed',
    },
  },
});

export type CalendarViewTriggerProps = Omit<ComponentProps<typeof ArkDatePicker.ViewTrigger>, 'asChild'>;

export function CalendarViewTrigger({ children, ...props }: CalendarViewTriggerProps) {
  const datePicker = useDatePickerContext();

  const decade = datePicker.getDecade();
  const title = datePicker.view === 'year'
    ? `${decade.start}년 ~ ${decade.end}년`
    : datePicker.visibleRangeText.start;

  return (
    <ViewTrigger {...props}>
      {children ?? title}
    </ViewTrigger>
  );
}
