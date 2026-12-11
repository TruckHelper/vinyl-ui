'use client';

import type { ComponentProps } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { Icon } from '../icon/Icon';

import { TriggerButton } from './PaginationButton';
import { usePaginationDisabled } from './PaginationDisabledContext';

export type PaginationFirstTriggerProps = Omit<ComponentProps<typeof ArkPagination.FirstTrigger>, 'asChild'>;

export function PaginationFirstTrigger({ children, disabled, ...props }: PaginationFirstTriggerProps) {
  const isDisabled = usePaginationDisabled(disabled);

  return (
    <ArkPagination.FirstTrigger
      {...props}
      disabled={isDisabled}
      asChild
    >
      <TriggerButton>
        {children ?? <Icon name="chevrons-left" />}
      </TriggerButton>
    </ArkPagination.FirstTrigger>
  );
}
