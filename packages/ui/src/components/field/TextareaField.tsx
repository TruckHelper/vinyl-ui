'use client';

import type { ChangeEvent, Ref } from 'react';

import { Field } from './Field';
import { Label } from './Label';
import { Textarea } from './Textarea';
import { ErrorMessage } from './ErrorMessage';

export type TextareaFieldProps = {
  label?: string;
  name: string;
  value: string;
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  placeholder?: string;
  rows?: number;
  errorMessage?: string;
  className?: string;
  onChangeValue: ({ name, value }: {
    name: string;
    value: string;
  }) => void;
  ref?: Ref<HTMLTextAreaElement>;
};

export function TextareaField({
  label,
  name,
  value,
  required = false,
  disabled = false,
  hasError = false,
  placeholder,
  rows,
  errorMessage,
  className,
  onChangeValue,
  ref,
}: TextareaFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChangeValue({
      name,
      value: event.target.value,
    });
  };

  return (
    <Field
      className={className}
      required={required}
      hasError={hasError || !!errorMessage}
      disabled={disabled}
    >
      {label ? <Label>{label}</Label> : null}
      <Textarea
        ref={ref}
        name={name}
        value={value}
        placeholder={placeholder}
        rows={rows}
        {...(errorMessage ? {} : { 'aria-describedby': undefined })}
        onChange={handleChange}
      />
      <ErrorMessage>{errorMessage}</ErrorMessage>
    </Field>
  );
}
