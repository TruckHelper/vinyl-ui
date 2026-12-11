'use client';

import type { ReactNode } from 'react';
import { useId } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { getPageNumbers, PaginationContext, usePaginationState } from './PaginationContext';
import { PaginationFirstTrigger } from './PaginationFirstTrigger';
import { PaginationItem } from './PaginationItem';
import { PaginationLastTrigger } from './PaginationLastTrigger';
import { PaginationNextTrigger } from './PaginationNextTrigger';
import { PaginationPrevTrigger } from './PaginationPrevTrigger';

const Container = styled('nav', {
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: { base: '8', tablet: '4' },
  },
});

const GROUPS = [
  { name: 'desktop', size: 10 },
  { name: 'mobile', size: 5 },
] as const;

const TRANSLATIONS = {
  rootLabel: '페이지네이션',
  firstTriggerLabel: '첫 페이지',
  prevTriggerLabel: '이전 페이지',
  nextTriggerLabel: '다음 페이지',
  lastTriggerLabel: '마지막 페이지',
  itemLabel: ({ page, totalPages }: { page: number; totalPages: number }) => (
    totalPages > 1 && page === totalPages ? `마지막 페이지, ${page} 페이지` : `${page} 페이지`
  ),
};

export type PaginationProps = {
  count: number;
  pageSize?: number;
  page: number;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
  onChangePage: ({ page }: { page: number }) => void;
};

export function Pagination({
  count,
  pageSize = 10,
  page,
  disabled = false,
  className,
  children,
  onChangePage,
}: PaginationProps) {
  const id = useId();
  const pagination = usePaginationState({ count, pageSize, page, disabled, onChangePage });

  return (
    <ArkPagination.Root
      count={pagination.count}
      pageSize={pagination.pageSize}
      page={pagination.page}
      translations={TRANSLATIONS}
      onPageChange={({ page }) => pagination.setPage(page)}
      asChild
    >
      <Container className={className}>
        <PaginationContext.Provider value={pagination}>
          {children ?? (
            <>
              <PaginationFirstTrigger />
              <PaginationPrevTrigger />
              {GROUPS.map(({ name, size }) => getPageNumbers(pagination, size).map((value) => (
                <PaginationItem
                  key={`${name}-${value}`}
                  id={`${id}-${name}-${value}`}
                  data-group={name}
                  value={value}
                />
              )))}
              <PaginationNextTrigger />
              <PaginationLastTrigger />
            </>
          )}
        </PaginationContext.Provider>
      </Container>
    </ArkPagination.Root>
  );
}
