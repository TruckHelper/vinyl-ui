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

const Frame = styled('div', {
  base: { width: '100%', containerType: 'inline-size' },
});

const Navigation = styled(Pagination, {
  base: {
    '&&': { gap: '6' },
    '@container (27rem <= width < 36rem)': { '&&': { gap: '4' } },
    '@container (width < 27rem)': { '&&': { gap: '2' } },
  },
}, { forwardProps: ['page'] });

const triggerStyle = {
  '&&': {
    height: '3.2rem',
    minWidth: '4.8rem',
    paddingInline: '8',
    gap: '4',
    border: '1px solid {colors.layout.default-line}',
    fontSize: 'button.small',
    _hover: { borderColor: 'layout.strong-line' },
    _disabled: {
      borderColor: 'layout.bg-light-gray',
      backgroundColor: 'transparent',
    },
  },
  '@container (27rem <= width < 36rem)': {
    '&&': { minWidth: '4rem', paddingInline: '4' },
  },
  '@container (width < 27rem)': {
    '&&': { minWidth: '3.4rem', paddingInline: '2' },
  },
} as const;

const First = styled(PaginationFirstTrigger, { base: { ...triggerStyle } });
const Previous = styled(PaginationPrevTrigger, { base: { ...triggerStyle } });
const Next = styled(PaginationNextTrigger, { base: { ...triggerStyle } });
const Last = styled(PaginationLastTrigger, { base: { ...triggerStyle } });

const Arrow = styled(Icon, {
  base: { '@container (width < 36rem)': { '&&': { display: 'none' } } },
});

const PageNumber = styled(PaginationItem, {
  base: {
    '&&': {
      height: '3.2rem',
      minWidth: '3.2rem',
      _selected: { backgroundColor: 'layout.primary', color: 'text.default-light' },
    },
    '@container (27rem <= width < 36rem)': { '&&': { minWidth: '2.8rem' } },
    '@container (width < 27rem)': { '&&': { minWidth: '2.4rem' } },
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
    <Frame>
      <Navigation
        count={count}
        page={page}
        onChangePage={({ page }) => setPage(page)}
      >
        <First>처음</First>
        <Previous>
          <Arrow name="chevron-left" />
          이전
        </Previous>
        {pages.map((number) => (
          <PageNumber
            key={number}
            value={number}
          >
            {String(number).padStart(2, '0')}
          </PageNumber>
        ))}
        <Next>
          다음
          <Arrow name="chevron-right" />
        </Next>
        <Last>끝</Last>
      </Navigation>
    </Frame>
  );
}
