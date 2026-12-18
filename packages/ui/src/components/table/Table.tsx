import type { ReactNode } from 'react';

import { styled } from 'styled-system/jsx/factory';

import { calculateColumnWidths } from './utils';

const Wrapper = styled('div', {
  base: {
    width: '100%',
    border: '1px solid',
    borderColor: 'layout.default-line',
    borderRadius: '8',
    overflowX: 'auto',
    backgroundColor: 'layout.bg-light',
    '&:has(> table > colgroup > col[data-column-width])': {
      containerType: 'inline-size',
    },
  },
});

const fixedLayout = {
  tableLayout: 'fixed',
  overflowWrap: 'anywhere',
} as const;

const Container = styled('table', {
  base: {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: 0,
    '&:has(> colgroup > col:not([data-column-width]))': fixedLayout,
    '@supports (width: attr(data-column-width type(<length-percentage>)))': {
      '&:has(> colgroup)': fixedLayout,
      '&[data-fixed-columns]': { width: '0' },
    },
  },
});

const Column = styled('col', {
  base: {
    width: 'attr(data-column-width type(<length-percentage>), auto)',
  },
});

export type TableColumnWidth = number | `${number}px` | `${number}rem` | 'auto';

export type TableProps = {
  columnWidths?: readonly TableColumnWidth[];
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
  children?: ReactNode;
};

export function Table({
  columnWidths = [],
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  children,
}: TableProps) {
  const { widths, allFixed } = calculateColumnWidths(columnWidths);

  return (
    <Wrapper className={className}>
      <Container
        data-fixed-columns={allFixed ? '' : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
      >
        {widths.length > 0 && (
          <colgroup>
            {widths.map((width, index) => (
              <Column
                key={index}
                data-column-width={width}
              />
            ))}
          </colgroup>
        )}
        {children}
      </Container>
    </Wrapper>
  );
}
