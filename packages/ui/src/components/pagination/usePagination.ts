'use client';

import type { PaginationOptions } from './PaginationContext';
import { getPageNumbers, usePaginationState } from './PaginationContext';

export type UsePaginationOptions = PaginationOptions & {
  groupSize?: number;
};

export function usePagination(options: UsePaginationOptions | number = 10) {
  const pagination = usePaginationState(typeof options === 'number' ? undefined : options);
  const groupSize = typeof options === 'number' ? options : options.groupSize;
  const { page, totalPages, disabled, setPage } = pagination;

  return {
    page,
    pages: getPageNumbers(pagination, groupSize),
    totalPages,
    setPage,
    hasPreviousPage: page > 1,
    hasNextPage: page < totalPages,
    disabled,
  };
}
