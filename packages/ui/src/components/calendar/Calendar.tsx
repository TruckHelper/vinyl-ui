'use client';

import type { ReactNode } from 'react';

import type { DatePickerValueChangeDetails } from '@ark-ui/react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import {
  CALENDAR_LOCALE,
  CALENDAR_TIME_ZONE,
  CALENDAR_TRANSLATIONS,
  formatDateValue,
  toDateValues,
} from './utils';

import { CalendarBody } from './CalendarBody';

const Root = styled(ArkDatePicker.Root, {
  base: { width: 'fit-content' },
});

export type CalendarProps = {
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
} & (
  | { selectionMode?: 'single'; value: string; onChangeValue: (value: string) => void }
  | { selectionMode: 'range'; value: [string, string]; onChangeValue: (value: [string, string]) => void }
);

export function Calendar(props: CalendarProps) {
  const dates = toDateValues(props.selectionMode === 'range' ? props.value : [props.value]);

  const handleValueChange = ({ value: [from, to] }: DatePickerValueChangeDetails) => {
    const first = from ? formatDateValue(from) : '';
    if (props.selectionMode === 'range') {
      props.onChangeValue([first, to ? formatDateValue(to) : '']);
      return;
    }

    props.onChangeValue(first);
  };

  return (
    <Root
      inline
      className={props.className}
      selectionMode={props.selectionMode}
      value={dates}
      disabled={props.disabled}
      locale={CALENDAR_LOCALE}
      timeZone={CALENDAR_TIME_ZONE}
      translations={CALENDAR_TRANSLATIONS}
      onValueChange={handleValueChange}
    >
      <ArkDatePicker.Content inert={props.disabled}>
        {props.children ?? <CalendarBody />}
      </ArkDatePicker.Content>
    </Root>
  );
}
