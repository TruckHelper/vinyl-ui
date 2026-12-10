'use client';

import type { DatePickerFieldProps } from './DatePickerField';
import { DatePickerField } from './DatePickerField';

export type DateRangeValue = [string, string];

export type DateRangePickerProps = DatePickerFieldProps & {
  value: DateRangeValue;
  onChangeValue: ({ name, value }: {
    name: string;
    value: DateRangeValue;
  }) => void;
};

export function DateRangePicker({ name, value, onChangeValue, ...props }: DateRangePickerProps) {
  return (
    <DatePickerField
      {...props}
      name={name}
      value={value}
      onChangeDates={(dates) => onChangeValue({ name, value: dates })}
    />
  );
}
