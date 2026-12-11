import { render, screen } from '@testing-library/react';

import { Button } from '../button/Button';

import { BottomActions } from './BottomActions';

describe('BottomActions', () => {
  it('renders children button', () => {
    render((
      <BottomActions>
        <Button fit="block">확인</Button>
      </BottomActions>
    ));

    expect(screen.getByRole('button', { name: '확인' })).toBeInTheDocument();
  });
});
