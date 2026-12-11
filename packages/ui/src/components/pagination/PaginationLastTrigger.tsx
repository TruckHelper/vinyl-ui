'use client';

import type { ComponentProps } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { Icon } from '../icon/Icon';

import { TriggerButton } from './PaginationButton';
import { usePaginationDisabled } from './PaginationDisabledContext';

export type PaginationLastTriggerProps = Omit<ComponentProps<typeof ArkPagination.LastTrigger>, 'asChild'>;

export function PaginationLastTrigger({ children, disabled, ...props }: PaginationLastTriggerProps) {
  const isDisabled = usePaginationDisabled(disabled);

  return (
    <ArkPagination.LastTrigger
      {...props}
      disabled={isDisabled}
      asChild
    >
      <TriggerButton>
        {children ?? <Icon name="chevrons-right" />}
      </TriggerButton>
    </ArkPagination.LastTrigger>
  );
}
