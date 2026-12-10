'use client';

import { useState } from 'react';

import { DatePicker, type DatePickerFormat } from '@bigmobility/vinyl-ui/date-picker';

import { styled } from 'styled-system/jsx';

const Frame = styled('div', {
  base: {
    width: '100%',
    maxWidth: '34rem',
  },
});

type DatePickerDemoProps = {
  name?: string;
  format?: DatePickerFormat;
  label?: string;
  initialValue?: string;
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  errorMessage?: string;
};

export default function DatePickerDemo({
  name = 'startDate',
  label = '시작일',
  format,
  initialValue = '',
  required = false,
  disabled = false,
  hasError = false,
  errorMessage,
}: DatePickerDemoProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <Frame>
      <DatePicker
        name={name}
        format={format}
        label={label}
        value={value}
        required={required}
        disabled={disabled}
        hasError={hasError}
        errorMessage={errorMessage}
        onChangeValue={({ value }) => setValue(value)}
      />
    </Frame>
  );
}
