'use client';

import type { ReactNode } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { PaginationDisabledContext } from './PaginationDisabledContext';
import { PaginationFirstTrigger } from './PaginationFirstTrigger';
import { PaginationItems } from './PaginationItems';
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
  const totalPages = Math.ceil(count / pageSize);
  const currentPage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));

  const handleChangePage = (details: { page: number }) => {
    onChangePage({ page: details.page });
  };

  return (
    <ArkPagination.Root
      count={count}
      pageSize={pageSize}
      page={currentPage}
      translations={TRANSLATIONS}
      onPageChange={handleChangePage}
      asChild
    >
      <Container className={className}>
        <PaginationDisabledContext.Provider value={disabled}>
          {children ?? (
            <>
              <PaginationFirstTrigger />
              <PaginationPrevTrigger />
              <PaginationItems />
              <PaginationNextTrigger />
              <PaginationLastTrigger />
            </>
          )}
        </PaginationDisabledContext.Provider>
      </Container>
    </ArkPagination.Root>
  );
}
