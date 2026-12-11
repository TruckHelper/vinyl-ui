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
      <PaginationFirstTrigger>처음</PaginationFirstTrigger>
      <PaginationPrevTrigger>이전</PaginationPrevTrigger>
      {pages.map((number) => (
        <PaginationItem
          key={number}
          value={number}
        >
          {String(number).padStart(2, '0')}
        </PaginationItem>
      ))}
      <PaginationNextTrigger>다음</PaginationNextTrigger>
      <PaginationLastTrigger>끝</PaginationLastTrigger>
    </Pagination>
  );
}
