'use client';

import type { ReactNode } from 'react';
import type { DateValue } from '@ark-ui/react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

const Cell = styled(ArkDatePicker.TableCell, {
  base: {
    padding: '0',
  },
});

const CellTrigger = styled(ArkDatePicker.TableCellTrigger, {
  base: {
    textStyle: 'button.small-normal',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '4rem',
    height: '4rem',
    borderRadius: '8',
    color: 'text.default',
    cursor: 'pointer',
    '&:hover:not([data-selected], [data-in-range], [data-disabled])': {
      backgroundColor: 'layout.bg-light-gray',
    },
    '&[data-in-range]': {
      borderRadius: '0',
      backgroundColor: 'layout.primary-subtle',
      color: 'text.accent-primary',
    },
    '&[data-selected]': {
      backgroundColor: 'layout.primary',
      color: 'text.default-light',
    },
    '&[data-range-start]': {
      borderTopLeftRadius: '8',
      borderBottomLeftRadius: '8',
    },
    '&[data-range-end]': {
      borderTopRightRadius: '8',
      borderBottomRightRadius: '8',
    },
    '&[data-disabled]': {
      backgroundColor: 'transparent',
      color: 'text.disable',
      cursor: 'default',
    },
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'layout.highlight-line',
      outlineOffset: '-2px',
    },
  },
});

export type CalendarDayCellProps = {
  value: DateValue;
  children?: ReactNode;
  className?: string;
  'aria-describedby'?: string;
};

export function CalendarDayCell({
  value,
  children = value.day,
  className,
  'aria-describedby': describedBy,
}: CalendarDayCellProps) {
  return (
    <Cell value={value}>
      <CellTrigger
        className={className}
        aria-describedby={describedBy}
      >
        {children}
      </CellTrigger>
    </Cell>
  );
}
