'use client';

import type { DatePickerFieldProps } from './DatePickerField';
import { DatePickerField } from './DatePickerField';

export type DatePickerProps = DatePickerFieldProps & {
  value: string;
  onChangeValue: ({ name, value }: {
    name: string;
    value: string;
  }) => void;
};

export function DatePicker({ name, value, onChangeValue, ...props }: DatePickerProps) {
  return (
    <DatePickerField
      {...props}
      name={name}
      value={[value]}
      onChangeDates={([date]) => onChangeValue({ name, value: date })}
    />
  );
}
