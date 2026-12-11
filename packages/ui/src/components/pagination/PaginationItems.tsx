'use client';

import { useId } from 'react';

import { PaginationItem } from './PaginationItem';
import { usePagination } from './usePagination';

export function PaginationItems() {
  const id = useId();
  const desktop = usePagination();
  const mobile = usePagination(5);

  return (
    <>
      {desktop.pages.map((value) => (
        <PaginationItem
          key={value}
          id={`${id}-desktop-${value}`}
          data-group="desktop"
          value={value}
        />
      ))}
      {mobile.pages.map((value) => (
        <PaginationItem
          key={value}
          id={`${id}-mobile-${value}`}
          data-group="mobile"
          value={value}
        />
      ))}
    </>
  );
}
