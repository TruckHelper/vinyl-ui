'use client';

import type { DatePickerValueChangeDetails } from '@ark-ui/react';
import { DatePicker as ArkDatePicker } from '@ark-ui/react';
import { useId, useRef } from 'react';

import { styled } from 'styled-system/jsx/factory';

import {
  CALENDAR_LOCALE,
  CALENDAR_TIME_ZONE,
  CALENDAR_TRANSLATIONS,
  formatDateValue,
  toDateValues,
} from '../calendar/utils';
import { ErrorMessage } from '../field/ErrorMessage';
import { Field } from '../field/Field';
import { Label } from '../field/Label';
import { createErrorId } from '../field/utils';

import { DatePickerCalendar } from './DatePickerCalendar';
import { DatePickerInputBox } from './DatePickerInputBox';
import type { DatePickerFormat } from './utils';
import { DATE_PICKER_POSITIONING, formatInputDate, parseDateString } from './utils';

const Root = styled(ArkDatePicker.Root, { base: { width: '100%' } });

const Control = styled(ArkDatePicker.Control, {
  base: { display: 'flex', alignItems: 'center', gap: '4', width: '100%' },
});

const Separator = styled('span', {
  base: { textStyle: 'body.medium-light', flexShrink: 0, color: 'text.input' },
});

export type DatePickerFieldProps = {
  name: string;
  label?: string;
  format?: DatePickerFormat;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  className?: string;
};

export function DatePickerField({
  name,
  value,
  label,
  format = 'YYYY-MM-DD',
  placeholder = format,
  required = false,
  disabled = false,
  hasError = false,
  errorMessage,
  className,
  onChangeDates,
}: DatePickerFieldProps & {
  value: [string] | [string, string];
  onChangeDates: (dates: [string, string]) => void;
}) {
  const id = useId();
  const openerId = useRef(`${id}-trigger`);
  const dates = toDateValues(value);
  const range = value.length === 2;
  const invalid = hasError || !!errorMessage;
  const describedBy = errorMessage ? createErrorId(id) : undefined;

  const trackTrigger = (triggerId: string) => {
    openerId.current = triggerId;
  };

  const sharedInputProps = {
    format,
    disabled,
    hasError: invalid,
    'aria-describedby': describedBy,
    onTrigger: trackTrigger,
  };

  const handleValueChange = ({ value: [from, to] }: DatePickerValueChangeDetails) => {
    onChangeDates([from ? formatDateValue(from) : '', to ? formatDateValue(to) : '']);
  };

  return (
    <Field
      className={className}
      id={id}
      required={required}
      hasError={invalid}
      disabled={disabled}
    >
      {label ? <Label>{label}</Label> : null}
      <Root
        ids={{
          input: (index) => (index === 0 ? id : `${id}-end`),
          get trigger() {
            return openerId.current;
          },
        }}
        selectionMode={range ? 'range' : 'single'}
        name={name}
        value={dates}
        locale={CALENDAR_LOCALE}
        timeZone={CALENDAR_TIME_ZONE}
        translations={CALENDAR_TRANSLATIONS}
        placeholder={placeholder}
        positioning={DATE_PICKER_POSITIONING}
        required={required}
        disabled={disabled}
        invalid={invalid}
        format={(date) => formatInputDate(date, format)}
        parse={parseDateString}
        onValueChange={handleValueChange}
      >
        <Control>
          <DatePickerInputBox
            {...sharedInputProps}
            index={0}
            value={dates[0] ? formatInputDate(dates[0], format) : ''}
            aria-label={range ? [label, '시작일'].filter(Boolean).join(' ') : undefined}
            triggerId={`${id}-trigger`}
          />
          {range && (
            <>
              <Separator aria-hidden>~</Separator>
              <DatePickerInputBox
                {...sharedInputProps}
                index={1}
                value={dates[1] ? formatInputDate(dates[1], format) : ''}
                aria-label={[label, '종료일'].filter(Boolean).join(' ')}
                triggerId={`${id}-trigger-end`}
              />
            </>
          )}
        </Control>
        <DatePickerCalendar />
      </Root>
      <ErrorMessage>{errorMessage}</ErrorMessage>
    </Field>
  );
}
