'use client';

import type { ComponentProps } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { buttonStyle } from './PaginationButton';
import { usePaginationDisabled } from './PaginationDisabledContext';

const PageButton = styled(ArkPagination.Item, {
  base: {
    ...buttonStyle,
    textStyle: 'button.small-normal',
    _selected: {
      backgroundColor: 'layout.primary-subtle',
      color: 'text.accent-primary',
      _disabled: {
        backgroundColor: 'layout.bg-disable',
        color: 'text.disable',
      },
    },
    '&[data-group="desktop"]': { display: { base: 'none', tablet: 'inline-flex' } },
    '&[data-group="mobile"]': { display: { base: 'inline-flex', tablet: 'none' } },
  },
});

export type PaginationItemProps = Omit<ComponentProps<typeof ArkPagination.Item>, 'asChild' | 'type'>;

export function PaginationItem({ value, children, disabled, ...props }: PaginationItemProps) {
  const isDisabled = usePaginationDisabled(disabled);

  return (
    <PageButton
      {...props}
      type="page"
      value={value}
      disabled={isDisabled}
    >
      {children ?? value}
    </PageButton>
  );
}
