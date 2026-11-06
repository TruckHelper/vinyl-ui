'use client';

import { useFieldContext } from './FieldContext';
import { createErrorId } from './utils';

type FieldControlProps = {
  id?: string;
  hasError?: boolean;
  disabled?: boolean;
  required?: boolean;
};

export function useFieldControlProps({ id, hasError, disabled, required }: FieldControlProps) {
  const field = useFieldContext();

  const controlId = id ?? field?.inputId;
  const invalid = hasError ?? field?.hasError ?? false;
  const errorId = field?.kind === 'group' ? field.errorId : controlId && createErrorId(controlId);

  return {
    id: controlId,
    hasError: invalid,
    disabled: disabled ?? field?.disabled ?? false,
    required: required ?? field?.required ?? false,
    'aria-invalid': invalid || undefined,
    'aria-describedby': invalid && errorId ? errorId : undefined,
  };
}
