'use client';

import type { ComponentProps } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { Icon } from '../icon/Icon';

import { TriggerButton } from './PaginationButton';
import { usePaginationDisabled } from './PaginationDisabledContext';

export type PaginationNextTriggerProps = Omit<ComponentProps<typeof ArkPagination.NextTrigger>, 'asChild'>;

export function PaginationNextTrigger({ children, disabled, ...props }: PaginationNextTriggerProps) {
  const isDisabled = usePaginationDisabled(disabled);

  return (
    <ArkPagination.NextTrigger
      {...props}
      disabled={isDisabled}
      asChild
    >
      <TriggerButton>
        {children ?? <Icon name="chevron-right" />}
      </TriggerButton>
    </ArkPagination.NextTrigger>
  );
}
