'use client';

import { useState } from 'react';

import {
  Pagination,
  PaginationItem,
  PaginationNextTrigger,
  PaginationPrevTrigger,
} from '@bigmobility/vinyl-ui/pagination';

export default function CustomPaginationDemo() {
  const [page, setPage] = useState(3);
  const count = 80;
  const pageSize = 10;
  const groupSize = 3;
  const totalPages = Math.ceil(count / pageSize);
  const start = Math.floor((page - 1) / groupSize) * groupSize + 1;
  const length = Math.min(groupSize, totalPages - start + 1);
  const pages = Array.from({ length }, (_, index) => start + index);

  return (
    <Pagination
      count={count}
      pageSize={pageSize}
      page={page}
      onChangePage={({ page }) => setPage(page)}
    >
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
    </Pagination>
  );
}
