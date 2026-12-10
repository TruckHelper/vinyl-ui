import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { DateRangePicker } from './DateRangePicker';

const context = describe;

describe('DateRangePicker', () => {
  const handleChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders start and end values', () => {
    render((
      <DateRangePicker
        name="period"
        label="기간"
        value={['2026-11-10', '2026-11-14']}
        onChangeValue={handleChange}
      />
    ));

    expect(screen.getByLabelText('기간 시작일')).toHaveValue('2026-11-10');
    expect(screen.getByLabelText('기간 종료일')).toHaveValue('2026-11-14');
  });

  it('listens for start and end date select events', async () => {
    const { rerender } = render((
      <DateRangePicker
        name="period"
        label="기간"
        value={['2026-11-01', '2026-11-02']}
        format="YYYY.MM.DD"
        onChangeValue={handleChange}
      />
    ));

    const triggers = screen.getAllByRole('button', { name: '달력 열기' });

    expect(triggers).toHaveLength(2);

    fireEvent.click(triggers[0] as HTMLElement);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 11월');
    });

    fireEvent.click(screen.getByText('10'));

    await waitFor(() => expect(handleChange).toHaveBeenCalledWith({
      name: 'period',
      value: ['2026-11-10', ''],
    }));

    rerender((
      <DateRangePicker
        name="period"
        label="기간"
        value={['2026-11-10', '']}
        format="YYYY.MM.DD"
        onChangeValue={handleChange}
      />
    ));

    fireEvent.click(screen.getByText('14'));

    await waitFor(() => expect(handleChange).toHaveBeenLastCalledWith({
      name: 'period',
      value: ['2026-11-10', '2026-11-14'],
    }));
  });

  context('with slash format', () => {
    it('displays range and emits ISO dates on typed selection', async () => {
      render((
        <DateRangePicker
          name="period"
          label="기간"
          value={['2026-11-10', '2026-11-14']}
          format="YYYY/MM/DD"
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByLabelText('기간 시작일')).toHaveValue('2026/11/10');
      const endInput = screen.getByLabelText('기간 종료일');
      expect(endInput).toHaveValue('2026/11/14');

      fireEvent.focus(endInput);
      fireEvent.input(endInput, { target: { value: '2026/11/20' } });
      fireEvent.keyDown(endInput, { key: 'Enter' });

      await waitFor(() => expect(handleChange).toHaveBeenCalledWith({
        name: 'period',
        value: ['2026-11-10', '2026-11-20'],
      }));
    });
  });

  context('when end trigger opens calendar', () => {
    it('completes range from initial start date', async () => {
      render((
        <DateRangePicker
          name="period"
          label="기간"
          value={['2026-11-10', '']}
          onChangeValue={handleChange}
        />
      ));

      const endTrigger = screen.getAllByRole('button', { name: '달력 열기' })[1]!;
      fireEvent.click(endTrigger);
      fireEvent.click(await screen.findByText('14'));

      await waitFor(() => expect(handleChange).toHaveBeenLastCalledWith({
        name: 'period',
        value: ['2026-11-10', '2026-11-14'],
      }));
    });

    it('restores focus to end trigger on Escape', async () => {
      render((
        <DateRangePicker
          name="period"
          label="기간"
          value={['2026-11-10', '2026-11-14']}
          onChangeValue={handleChange}
        />
      ));

      const endTrigger = screen.getAllByRole('button', { name: /달력 열기/ })[1]!;
      endTrigger.focus();
      fireEvent.click(endTrigger);

      await waitFor(() => expect(document.activeElement).toHaveTextContent(/^\d+$/));
      fireEvent.keyDown(document.activeElement as Element, { key: 'Escape' });

      await waitFor(() => expect(endTrigger).toHaveFocus());
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  context('without start date', () => {
    it('ignores end date', () => {
      render((
        <DateRangePicker
          name="period"
          label="기간"
          value={['', '2026-11-14']}
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByLabelText('기간 시작일')).toHaveValue('');
      expect(screen.getByLabelText('기간 종료일')).toHaveValue('');
    });
  });

  context('with same field name', () => {
    it('links both inputs in each range to their own error', () => {
      render((
        <>
          <DateRangePicker
            name="period"
            label="예약 기간"
            value={['', '']}
            errorMessage="예약 기간 오류"
            onChangeValue={handleChange}
          />
          <DateRangePicker
            name="period"
            label="방문 기간"
            value={['', '']}
            errorMessage="방문 기간 오류"
            onChangeValue={handleChange}
          />
        </>
      ));

      expect(screen.getAllByRole('alert')).toHaveLength(2);

      for (const label of ['예약 기간', '방문 기간']) {
        for (const endpoint of ['시작일', '종료일']) {
          const input = screen.getByLabelText(`${label} ${endpoint}`);
          expect(input).toHaveAttribute('aria-invalid', 'true');
          expect(input).toHaveAccessibleDescription(`${label} 오류`);
        }
      }
    });
  });

  context('when disabled', () => {
    it('disables both inputs', () => {
      render((
        <DateRangePicker
          name="period"
          label="기간"
          value={['2026-11-10', '2026-11-14']}
          disabled
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByLabelText('기간 시작일')).toBeDisabled();
      expect(screen.getByLabelText('기간 종료일')).toBeDisabled();
    });
  });
});
