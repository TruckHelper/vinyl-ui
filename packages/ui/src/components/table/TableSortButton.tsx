import { styled } from 'styled-system/jsx/factory';

import { Icon } from '../icon/Icon';

import type { TableSort } from './TableHeaderCell';

const Container = styled('button', {
  base: {
    fontSize: '1.6rem',
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    padding: 0,
    border: 'none',
    borderRadius: '4',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'layout.highlight-line',
      outlineOffset: '2px',
    },
  },
});

const Arrow = styled(Icon, {
  base: { color: 'text.disable' },
  variants: {
    active: {
      true: { color: 'text.default' },
    },
  },
});

export type TableSortButtonProps = {
  direction: TableSort;
  label: string;
  onClick: () => void;
};

export function TableSortButton({
  direction,
  label,
  onClick,
}: TableSortButtonProps) {
  return (
    <Container
      type="button"
      aria-label={label}
      onClick={onClick}
    >
      <Arrow
        name="chevron-up"
        active={direction === 'asc'}
      />
      <Arrow
        name="chevron-down"
        active={direction === 'desc'}
      />
    </Container>
  );
}
