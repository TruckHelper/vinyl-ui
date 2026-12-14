'use client';

import type { ReactNode } from 'react';
import { useId } from 'react';
import { Pagination as ArkPagination } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { PaginationDisabledContext } from './PaginationContext';
import { PaginationFirstTrigger } from './PaginationFirstTrigger';
import { PaginationItem } from './PaginationItem';
import { PaginationLastTrigger } from './PaginationLastTrigger';
import { PaginationNextTrigger } from './PaginationNextTrigger';
import { PaginationPrevTrigger } from './PaginationPrevTrigger';
import { usePagination } from './usePagination';
import { calculatePageGroup, toValidPageNumber, toValidPaginationCount, toValidPaginationSize } from './utils';

const Container = styled('nav', {
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: { base: '8', tablet: '4' },
  },
});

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
  const itemCount = toValidPaginationCount(count);
  const itemsPerPage = toValidPaginationSize(pageSize);
  const totalPageCount = Math.ceil(itemCount / itemsPerPage);
  const { currentPage, pages } = usePagination({ currentPage: page, totalPageCount });

  const handlePageChange = ({ page: value }: { page: number }) => {
    const nextPage = toValidPageNumber(value, totalPageCount);

    if (disabled || nextPage === currentPage) {
      return;
    }

    onChangePage({ page: nextPage });
  };

  return (
    <ArkPagination.Root
      count={itemCount}
      pageSize={itemsPerPage}
      page={currentPage}
      onPageChange={handlePageChange}
      asChild
    >
      <Container className={className}>
        <PaginationDisabledContext.Provider value={disabled}>
          {children ?? (
            <>
              <PaginationFirstTrigger />
              <PaginationPrevTrigger />
              {[
                { name: 'desktop', pages },
                { name: 'mobile', pages: calculatePageGroup(currentPage, totalPageCount, 5).pages },
              ].map(({ name, pages: groupPages }) => groupPages.map((value) => (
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
        </PaginationDisabledContext.Provider>
      </Container>
    </ArkPagination.Root>
  );
}
