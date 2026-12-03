'use client';

import { useState } from 'react';

import { PasswordField, type PasswordFieldProps } from '@bigmobility/vinyl-ui/field';

import { styled } from 'styled-system/jsx';

const Frame = styled('div', {
  base: {
    width: '100%',
    maxWidth: '34rem',
  },
});

type PasswordFieldDemoProps = {
  label?: string;
  name?: string;
  initialValue?: string;
  placeholder?: string;
  autoComplete?: PasswordFieldProps['autoComplete'];
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  errorMessage?: string;
};

export default function PasswordFieldDemo({
  label = '비밀번호',
  name = 'password',
  initialValue = '',
  placeholder,
  autoComplete,
  required = false,
  disabled = false,
  hasError = false,
  errorMessage,
}: PasswordFieldDemoProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <Frame>
      <PasswordField
        name={name}
        label={label}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        disabled={disabled}
        hasError={hasError}
        errorMessage={errorMessage}
        onChangeValue={({ value: next }) => setValue(next)}
      />
    </Frame>
  );
}
