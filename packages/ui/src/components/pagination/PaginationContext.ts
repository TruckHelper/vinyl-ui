'use client';

import { createContext, useContext, useState } from 'react';

export type PaginationOptions = {
  count: number;
  pageSize?: number;
  defaultPage?: number;
  page?: number;
  onChangePage?: ({ page }: { page: number }) => void;
  disabled?: boolean;
};

type PaginationState = {
  count: number;
  pageSize: number;
  page: number;
  totalPages: number;
  disabled: boolean;
  setPage: (page: number) => void;
};

export const PaginationContext = createContext<PaginationState | null>(null);

export function usePaginationDisabled(disabled?: boolean) {
  return useContext(PaginationContext)?.disabled || disabled || undefined;
}

export function normalizeSize(size = 10) {
  return Number.isSafeInteger(size) && size > 0 ? size : 10;
}

export function getPageNumbers({ page, totalPages }: PaginationState, groupSize?: number) {
  const size = normalizeSize(groupSize);
  const start = Math.floor((page - 1) / size) * size + 1;
  const length = Math.min(size, totalPages - start + 1);

  return Array.from({ length }, (_, index) => start + index);
}

function clampPage(page: number, totalPages: number) {
  return Math.max(1, Math.min(Math.trunc(page) || 1, totalPages));
}

export function usePaginationState(options?: PaginationOptions): PaginationState {
  const context = useContext(PaginationContext);
  const [internalPage, setInternalPage] = useState(options?.defaultPage ?? 1);

  if (!options && context) {
    return context;
  }

  if (!options) {
    throw new Error('usePagination requires options or a parent Pagination.');
  }

  const count = Number.isSafeInteger(options.count) ? Math.max(0, options.count) : 0;
  const pageSize = normalizeSize(options.pageSize);
  const totalPages = Math.ceil(count / pageSize);
  const page = clampPage(options.page ?? internalPage, totalPages);
  const disabled = options.disabled ?? false;

  const setPage = (value: number) => {
    const nextPage = clampPage(value, totalPages);

    if (disabled || nextPage === page) {
      return;
    }

    if (options.page === undefined) {
      setInternalPage(nextPage);
    }

    options.onChangePage?.({ page: nextPage });
  };

  return { count, pageSize, page, totalPages, disabled, setPage };
}
