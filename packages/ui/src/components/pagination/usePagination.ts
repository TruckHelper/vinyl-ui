import { calculatePageGroup, toValidPageNumber, toValidPaginationCount, toValidPaginationSize } from './utils';

export type UsePaginationOptions = {
  currentPage: number;
  totalPageCount: number;
  pageGroupSize?: number;
};

export function usePagination({
  currentPage,
  totalPageCount,
  pageGroupSize = 10,
}: UsePaginationOptions) {
  const count = toValidPaginationCount(totalPageCount);
  const page = toValidPageNumber(currentPage, count);
  const size = toValidPaginationSize(pageGroupSize);
  const { start, end, pages } = calculatePageGroup(page, count, size);
  const hasNextGroup = end < count;

  return {
    pages,
    currentPage: page,
    totalPageCount: count,
    previousPage: Math.max(1, page - 1),
    nextPage: page < count ? page + 1 : page,
    previousGroupStartPage: Math.max(1, start - size),
    nextGroupStartPage: hasNextGroup ? start + size : start,
    hasPreviousPage: page > 1,
    hasNextPage: page < count,
    hasPreviousGroup: start > 1,
    hasNextGroup,
  };
}
