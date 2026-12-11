import { act, renderHook } from '@testing-library/react';

import { Pagination, usePagination } from '../../pagination';

describe('usePagination outside Pagination', () => {
  it('starts on the first page and displays ten page numbers by default', () => {
    const { result } = renderHook(() => usePagination({ count: 101 }));

    expect(result.current).toMatchObject({
      page: 1,
      pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      totalPages: 11,
      hasPreviousPage: false,
      hasNextPage: true,
      disabled: false,
    });
  });

  it('moves from the default page to a partial last group', () => {
    const onChangePage = jest.fn();
    const { result } = renderHook(() => usePagination({
      count: 23,
      pageSize: 5,
      groupSize: 3,
      defaultPage: 3,
      onChangePage,
    }));

    expect(result.current.page).toBe(3);
    expect(result.current.pages).toEqual([1, 2, 3]);

    act(() => result.current.setPage(5));

    expect(onChangePage).toHaveBeenCalledWith({ page: 5 });
    expect(result.current).toMatchObject({
      page: 5,
      pages: [4, 5],
      hasPreviousPage: true,
      hasNextPage: false,
    });
  });

  it('waits for the controlled page to change after requesting navigation', () => {
    const onChangePage = jest.fn();
    const { result, rerender } = renderHook(
      (page) => usePagination({ count: 100, page, onChangePage }),
      { initialProps: 2 },
    );

    act(() => result.current.setPage(4));

    expect(onChangePage).toHaveBeenCalledWith({ page: 4 });
    expect(result.current.page).toBe(2);

    rerender(4);

    expect(result.current.page).toBe(4);
    expect(onChangePage).toHaveBeenCalledTimes(1);
  });

  it('limits the current page as the item count shrinks and hides numbers when empty', () => {
    const { result, rerender } = renderHook(
      (count) => usePagination({ count, defaultPage: 9 }),
      { initialProps: 100 },
    );

    rerender(18);

    expect(result.current.page).toBe(2);
    expect(result.current.pages).toEqual([1, 2]);
    expect(result.current.hasNextPage).toBe(false);

    rerender(0);

    expect(result.current).toMatchObject({
      pages: [],
      totalPages: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    });
  });

  it('ignores navigation requests when disabled', () => {
    const onChangePage = jest.fn();
    const { result } = renderHook(() => usePagination({
      count: 100,
      disabled: true,
      onChangePage,
    }));

    act(() => result.current.setPage(2));

    expect(result.current.disabled).toBe(true);
    expect(result.current.page).toBe(1);
    expect(onChangePage).not.toHaveBeenCalled();
  });
});

describe('usePagination inside Pagination', () => {
  it('reads the current group and disabled state from the parent', () => {
    const { result } = renderHook(() => usePagination(3), {
      wrapper: ({ children }) => (
        <Pagination
          count={100}
          page={4}
          disabled
          onChangePage={jest.fn()}
        >
          {children}
        </Pagination>
      ),
    });

    expect(result.current).toMatchObject({
      page: 4,
      pages: [4, 5, 6],
      totalPages: 10,
      disabled: true,
    });
  });
});
