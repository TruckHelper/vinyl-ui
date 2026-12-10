'use client';

import type { ComponentProps } from 'react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { Icon } from '../icon/Icon';

const NextTrigger = styled(ArkDatePicker.NextTrigger, {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: '4rem',
    height: '4rem',
    padding: '0',
    border: 'none',
    borderRadius: '8',
    backgroundColor: 'transparent',
    color: 'text.default',
    fontSize: '2rem',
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

export type CalendarNextTriggerProps = Omit<ComponentProps<typeof ArkDatePicker.NextTrigger>, 'asChild'>;

export function CalendarNextTrigger({ children, ...props }: CalendarNextTriggerProps) {
  return (
    <NextTrigger {...props}>
      {children ?? <Icon name="chevron-right" />}
    </NextTrigger>
  );
}
