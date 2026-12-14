'use client';

import { useState } from 'react';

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
  const [currentPage, setCurrentPage] = useState(3);
  const count = 80;
  const pageSize = 10;
  const { pages } = usePagination({
    currentPage,
    totalPageCount: Math.ceil(count / pageSize),
    pageGroupSize: 3,
  });

  return (
    <Pagination
      count={count}
      pageSize={pageSize}
      page={currentPage}
      onChangePage={({ page }) => setCurrentPage(page)}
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
