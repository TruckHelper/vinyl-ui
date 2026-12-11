'use client';

import { Icon } from '@bigmobility/vinyl-ui/icon';
import {
  Pagination,
  PaginationFirstTrigger,
  PaginationItem,
  PaginationLastTrigger,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  usePagination,
} from '@bigmobility/vinyl-ui/pagination';

import { styled } from 'styled-system/jsx';

const Navigation = styled('div', {
  base: {
    width: '100%',
    containerType: 'inline-size',
    '& > nav': { gap: '6' },
    '& button': {
      height: '3.2rem',
      minWidth: '3.2rem',
      fontSize: 'button.small',
    },
    '& button[data-part$="-trigger"]': {
      minWidth: '4.8rem',
      paddingInline: '8',
      gap: '4',
      border: '1px solid {colors.layout.default-line}',
      _hover: { borderColor: 'layout.strong-line' },
      _disabled: {
        borderColor: 'layout.bg-light-gray',
        backgroundColor: 'transparent',
      },
    },
    '@container (27rem <= width < 36rem)': {
      '& > nav': { gap: '4' },
      '& button': { minWidth: '2.8rem' },
      '& button[data-part$="-trigger"]': { minWidth: '4rem', paddingInline: '4' },
    },
    '@container (width < 36rem)': {
      '& [data-part$="-trigger"] > span': { display: 'none' },
    },
    '@container (width < 27rem)': {
      '& > nav': { gap: '2' },
      '& button': { minWidth: '2.4rem' },
      '& button[data-part$="-trigger"]': { minWidth: '3.4rem', paddingInline: '2' },
    },
    '& [aria-current="page"]': {
      backgroundColor: 'layout.primary',
      color: 'text.default-light',
    },
  },
});

export default function CustomPaginationDemo() {
  const count = 80;
  const { page, pages, setPage } = usePagination({
    count,
    defaultPage: 3,
    groupSize: 3,
  });

  return (
    <Navigation>
      <Pagination
        count={count}
        page={page}
        onChangePage={({ page }) => setPage(page)}
      >
        <PaginationFirstTrigger>처음</PaginationFirstTrigger>
        <PaginationPrevTrigger>
          <Icon name="chevron-left" />
          이전
        </PaginationPrevTrigger>
        {pages.map((number) => (
          <PaginationItem
            key={number}
            value={number}
          >
            {String(number).padStart(2, '0')}
          </PaginationItem>
        ))}
        <PaginationNextTrigger>
          다음
          <Icon name="chevron-right" />
        </PaginationNextTrigger>
        <PaginationLastTrigger>끝</PaginationLastTrigger>
      </Pagination>
    </Navigation>
  );
}
