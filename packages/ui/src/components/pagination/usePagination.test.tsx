import { renderHook } from '@testing-library/react';

import { usePagination } from '../../pagination';

const context = describe;

describe('usePagination', () => {
  it('returns page numbers and navigation targets', () => {
    const { result } = renderHook(() => usePagination({
      currentPage: 7,
      totalPageCount: 12,
      pageGroupSize: 5,
    }));

    expect(result.current).toMatchObject({
      currentPage: 7,
      totalPageCount: 12,
      pages: [6, 7, 8, 9, 10],
      previousPage: 6,
      nextPage: 8,
      previousGroupStartPage: 1,
      nextGroupStartPage: 11,
      hasPreviousPage: true,
      hasNextPage: true,
      hasPreviousGroup: true,
      hasNextGroup: true,
    });
  });

  context('with invalid current page', () => {
    it('converts to first page', () => {
      const { result } = renderHook(() => usePagination({ currentPage: -1, totalPageCount: 12 }));

      expect(result.current).toMatchObject({
        currentPage: 1,
        previousPage: 1,
        previousGroupStartPage: 1,
        hasPreviousPage: false,
        hasPreviousGroup: false,
      });
    });
  });

  context('with invalid page group size', () => {
    it('uses default group size of ten', () => {
      const { result } = renderHook(
        () => usePagination({ currentPage: 11, totalPageCount: 25, pageGroupSize: 0 }));

      expect(result.current.pages).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    });
  });
});
