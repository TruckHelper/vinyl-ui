import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { Calendar } from '../../calendar';

const context = describe;

describe('Calendar', () => {
  const handleChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  context('with single selection', () => {
    it('listens for date click event', async () => {
      render((
        <Calendar
          value="2026-11-06"
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 11월');

      fireEvent.click(screen.getByText('15'));

      await waitFor(() => expect(handleChange).toHaveBeenCalledWith('2026-11-15'));
    });

    it('navigates months and switches to year selection', async () => {
      render((
        <Calendar
          value="2026-11-06"
          onChangeValue={handleChange}
        />
      ));

      fireEvent.click(screen.getByRole('button', { name: '다음 달' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '월 선택으로 전환' }))
        .toHaveTextContent('2026년 12월'));

      fireEvent.click(screen.getByRole('button', { name: '이전 달' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '월 선택으로 전환' }))
        .toHaveTextContent('2026년 11월'));

      fireEvent.click(screen.getByRole('button', { name: '월 선택으로 전환' }));
      fireEvent.click(await screen.findByRole('button', { name: '연도 선택으로 전환' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '연도 선택으로 전환' }))
        .toHaveTextContent('2020년 ~ 2029년'));
    });
  });

  context('with range selection', () => {
    it('listens for date click event', async () => {
      const handleChange = jest.fn();
      render((
        <Calendar
          selectionMode="range"
          value={['2026-11-01', '2026-11-02']}
          onChangeValue={handleChange}
        />
      ));

      fireEvent.click(screen.getByText('10'));

      await waitFor(() => expect(handleChange).toHaveBeenCalledWith(['2026-11-10', '']));
    });
  });
});
