import type { ReactNode } from 'react';

import { Icon } from '@bigmobility/vinyl-ui/icon';

import { styled } from 'styled-system/jsx';

const Screen = styled('section', {
  base: {
    width: '100%',
    maxWidth: '37.5rem',
    height: '42rem',
    marginInline: 'auto',
    overflowY: 'auto',
    isolation: 'isolate',
    border: '1px solid',
    borderColor: 'layout.default-line',
    borderRadius: '1.6rem',
    backgroundColor: 'layout.bg-light',
  },
});

const Title = styled('div', {
  base: {
    padding: '16',
    textAlign: 'center',
    textStyle: 'body.large-bold',
    borderBottom: '1px solid {colors.layout.default-line}',
  },
});

const Banner = styled('div', {
  base: {
    display: 'grid',
    placeItems: 'center',
    height: '12rem',
    margin: '16',
    borderRadius: '0.8rem',
    backgroundColor: 'layout.bg-light-gray',
    color: 'text.soft',
  },
});

const Row = styled('div', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '12',
    marginInline: '16',
    paddingBlock: '16',
    '& + &': {
      borderTop: '1px solid',
      borderColor: 'layout.default-line',
    },
    '&::before': {
      content: '""',
      width: '4.8rem',
      height: '4.8rem',
      borderRadius: '0.8rem',
      backgroundColor: 'layout.bg-light-gray',
    },
  },
});

const Lines = styled('div', {
  base: {
    flex: '1',
    display: 'grid',
    gap: '8',
    '&::before, &::after': {
      content: '""',
      height: '1rem',
      borderRadius: '0.4rem',
      backgroundColor: 'layout.default-line',
    },
    '&::before': { width: '45%' },
    '&::after': { width: '85%', backgroundColor: 'layout.bg-light-gray' },
  },
});

type BottomActionsPreviewProps = {
  title: string;
  children: ReactNode;
};

export default function BottomActionsPreview({ title, children }: BottomActionsPreviewProps) {
  return (
    <Screen
      aria-label={title}
      tabIndex={0}
    >
      <Title>{title}</Title>
      <div aria-hidden="true">
        <Banner><Icon name="image" /></Banner>
        {Array.from({ length: 5 }, (_, index) => (
          <Row key={index}>
            <Lines />
          </Row>
        ))}
      </div>
      {children}
    </Screen>
  );
}
