'use client';

import {
  Pagination,
  PaginationFirstTrigger,
  PaginationItem,
  PaginationLastTrigger,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  usePagination,
} from '@bigmobility/vinyl-ui/pagination';

export default function CustomPaginationDemo() {
  const count = 80;
  const { page, pages, setPage } = usePagination({
    count,
    defaultPage: 3,
    groupSize: 3,
  });

  return (
    <Pagination
      count={count}
      page={page}
      onChangePage={({ page }) => setPage(page)}
    >
      <PaginationFirstTrigger />
      <PaginationPrevTrigger />
      {pages.map((number) => (
        <PaginationItem
          key={number}
          value={number}
        />
      ))}
      <PaginationNextTrigger />
      <PaginationLastTrigger />
    </Pagination>
  );
}
