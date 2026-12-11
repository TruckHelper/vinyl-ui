'use client';

import { useState } from 'react';

import {
  Pagination,
  PaginationItem,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  usePagination,
} from '@bigmobility/vinyl-ui/pagination';

function PageNumbers() {
  const { pages } = usePagination(3);

  return (
    <>
      {pages.map((page) => (
        <PaginationItem
          key={page}
          value={page}
        >
          {String(page).padStart(2, '0')}
        </PaginationItem>
      ))}
    </>
  );
}

export default function CustomPaginationDemo() {
  const [page, setPage] = useState(3);

  return (
    <Pagination
      count={80}
      page={page}
      onChangePage={({ page }) => setPage(page)}
    >
      <PaginationPrevTrigger>이전</PaginationPrevTrigger>
      <PageNumbers />
      <PaginationNextTrigger>다음</PaginationNextTrigger>
    </Pagination>
  );
}
