import type { ReactNode } from 'react';

import { styled } from 'styled-system/jsx/factory';

const Container = styled('td', {
  base: {
    textStyle: 'body.small-light',
    padding: '12',
    color: 'text.default',
    textAlign: 'left',
    overflow: 'hidden',
  },
});

export type TableCellProps = {
  colSpan?: number;
  rowSpan?: number;
  className?: string;
  children?: ReactNode;
};

export function TableCell({
  colSpan,
  rowSpan,
  className,
  children,
}: TableCellProps) {
  return (
    <Container
      className={className}
      colSpan={colSpan}
      rowSpan={rowSpan}
    >
      {children}
    </Container>
  );
}
