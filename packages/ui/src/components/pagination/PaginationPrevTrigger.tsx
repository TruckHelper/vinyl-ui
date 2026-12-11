'use client';

import type { ComponentProps } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { Icon } from '../icon/Icon';

import { TriggerButton } from './PaginationButton';
import { usePaginationDisabled } from './PaginationDisabledContext';

export type PaginationPrevTriggerProps = Omit<ComponentProps<typeof ArkPagination.PrevTrigger>, 'asChild'>;

export function PaginationPrevTrigger({ children, disabled, ...props }: PaginationPrevTriggerProps) {
  const isDisabled = usePaginationDisabled(disabled);

  return (
    <ArkPagination.PrevTrigger
      {...props}
      disabled={isDisabled}
      asChild
    >
      <TriggerButton>
        {children ?? <Icon name="chevron-left" />}
      </TriggerButton>
    </ArkPagination.PrevTrigger>
  );
}
