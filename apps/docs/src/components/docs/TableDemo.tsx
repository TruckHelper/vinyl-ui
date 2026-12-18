'use client';

import { useState } from 'react';

import { Badge } from '@bigmobility/vinyl-ui/badge';
import { Link } from '@bigmobility/vinyl-ui/link';
import type { TableSort } from '@bigmobility/vinyl-ui/table';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from '@bigmobility/vinyl-ui/table';

import { styled } from 'styled-system/jsx';

const DetailLink = styled(Link, {
  base: { textStyle: 'button.small-normal' },
});

const rows = [
  {
    id: 1,
    name: '홍길동',
    date: '2026-11-03',
    status: '처리 중',
  },
  {
    id: 2,
    name: '김철수',
    date: '2026-11-01',
    status: '접수',
  },
  {
    id: 3,
    name: '이영희',
    date: '2026-11-05',
    status: '재검토중',
  },
];

function BasicTable() {
  return (
    <Table aria-label="Applications">
      <TableHeader>
        <TableRow>
          <TableHeaderCell>이름</TableHeaderCell>
          <TableHeaderCell>신청일</TableHeaderCell>
          <TableHeaderCell>상태</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.date}</TableCell>
            <TableCell>{row.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function SortTable() {
  const [sort, setSort] = useState<{ name: string; value: TableSort }>({
    name: 'date',
    value: 'desc',
  });

  const column = sort.name === 'name' ? 'name' : 'date';
  const direction = sort.value === 'asc' ? 1 : -1;
  const sortedRows = sort.value === 'none'
    ? rows
    : [...rows].sort((a, b) => a[column].localeCompare(b[column]) * direction);

  return (
    <Table aria-label="Applications">
      <TableHeader>
        <TableRow>
          <TableHeaderCell
            name="name"
            sort={sort.name === 'name' ? sort.value : 'none'}
            onChangeSort={setSort}
          >
            이름
          </TableHeaderCell>
          <TableHeaderCell
            name="date"
            sort={sort.name === 'date' ? sort.value : 'none'}
            onChangeSort={setSort}
          >
            신청일
          </TableHeaderCell>
          <TableHeaderCell>상태</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedRows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.date}</TableCell>
            <TableCell>{row.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function CellContentTable() {
  return (
    <Table aria-label="Applications">
      <TableHeader>
        <TableRow>
          <TableHeaderCell>이름</TableHeaderCell>
          <TableHeaderCell>상태</TableHeaderCell>
          <TableHeaderCell>상세</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>
              <Badge>{row.status}</Badge>
            </TableCell>
            <TableCell>
              <DetailLink href="#다양한-컴포넌트-조합">보기</DetailLink>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function MergedCellsTable() {
  return (
    <Table
      aria-label="Item quantities"
      columnWidths={[2, 5, 3]}
    >
      <TableHeader>
        <TableRow>
          <TableHeaderCell colSpan={2}>품목 정보</TableHeaderCell>
          <TableHeaderCell rowSpan={2}>수량</TableHeaderCell>
        </TableRow>
        <TableRow>
          <TableHeaderCell>분류</TableHeaderCell>
          <TableHeaderCell>품목</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell rowSpan={2}>문구</TableCell>
          <TableCell>연필</TableCell>
          <TableCell>3</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>공책</TableCell>
          <TableCell>2</TableCell>
        </TableRow>
        <TableRow>
          <TableCell colSpan={2}>합계</TableCell>
          <TableCell>5</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function ColumnWidthTable() {
  return (
    <Table
      aria-label="Applications"
      columnWidths={['6rem', 2, 3, '100px']}
    >
      <TableHeader>
        <TableRow>
          <TableHeaderCell>번호</TableHeaderCell>
          <TableHeaderCell>이름</TableHeaderCell>
          <TableHeaderCell>신청일</TableHeaderCell>
          <TableHeaderCell>상태</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.date}</TableCell>
            <TableCell>{row.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

type TableDemoProps = {
  variant?: 'basic' | 'sort' | 'cell-content' | 'merged-cells' | 'column-width';
};

export default function TableDemo({ variant = 'basic' }: TableDemoProps) {
  if (variant === 'sort') {
    return <SortTable />;
  }

  if (variant === 'cell-content') {
    return <CellContentTable />;
  }

  if (variant === 'merged-cells') {
    return <MergedCellsTable />;
  }

  if (variant === 'column-width') {
    return <ColumnWidthTable />;
  }

  return <BasicTable />;
}
