'use client';

import type { PaginationOptions } from './PaginationContext';
import { normalizeSize, usePaginationState } from './PaginationContext';

export type UsePaginationOptions = PaginationOptions & {
  groupSize?: number;
};

export function usePagination(options: UsePaginationOptions | number = 10) {
  const { page, totalPages, disabled, setPage } = usePaginationState(
    typeof options === 'number' ? undefined : options,
  );
  const size = normalizeSize(typeof options === 'number' ? options : options.groupSize);
  const start = Math.floor((page - 1) / size) * size + 1;
  const length = Math.min(size, totalPages - start + 1);
  const pages = Array.from({ length }, (_, index) => start + index);

  return {
    page,
    pages,
    totalPages,
    setPage,
    hasPreviousPage: page > 1,
    hasNextPage: page < totalPages,
    disabled,
  };
}
