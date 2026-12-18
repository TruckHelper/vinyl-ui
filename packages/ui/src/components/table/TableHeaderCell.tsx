'use client';

import type { ReactNode } from 'react';

import { styled } from 'styled-system/jsx/factory';

import { TableSortButton } from './TableSortButton';

const Container = styled('th', {
  base: {
    textStyle: 'body.small-normal',
    padding: '12',
    color: 'text.heading',
    textAlign: 'left',
    overflow: 'hidden',
  },
});

const Content = styled('div', {
  base: {
    display: 'flex',
    gap: '4',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export type TableSort = 'none' | 'asc' | 'desc';

const ariaSortValues = {
  none: undefined,
  asc: 'ascending',
  desc: 'descending',
} as const;

const nextSort: Record<TableSort, TableSort> = {
  none: 'asc',
  asc: 'desc',
  desc: 'none',
};

type BaseProps = {
  colSpan?: number;
  rowSpan?: number;
  className?: string;
  children?: ReactNode;
};

type StaticProps = BaseProps & {
  sort?: undefined;
  name?: never;
  onChangeSort?: never;
};

type SortableProps = BaseProps & {
  sort: TableSort;
  name: string;
  onChangeSort: ({ name, value }: {
    name: string;
    value: TableSort;
  }) => void;
};

export type TableHeaderCellProps = StaticProps | SortableProps;

export function TableHeaderCell({
  colSpan,
  rowSpan,
  className,
  children,
  sort,
  name,
  onChangeSort,
}: TableHeaderCellProps) {
  return (
    <Container
      className={className}
      scope="col"
      colSpan={colSpan}
      rowSpan={rowSpan}
      aria-sort={sort && ariaSortValues[sort]}
    >
      {sort === undefined ? children : (
        <Content>
          {children}
          <TableSortButton
            direction={sort}
            label={`Sort by ${name}`}
            onClick={() => onChangeSort({ name, value: nextSort[sort] })}
          />
        </Content>
      )}
    </Container>
  );
}
