import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { DatePicker } from './DatePicker';

const context = describe;

describe('DatePicker', () => {
  const handleChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  context.each([
    { format: undefined, display: '2026-11-06', typed: '20261225' },
    { format: 'YYYY.MM.DD', display: '2026.11.06', typed: '2026.12.25' },
    { format: 'YYYY/MM/DD', display: '2026/11/06', typed: '2026/12/25' },
  ] as const)('with display format $format', ({ format, display, typed }) => {
    it('displays formatted date and listens for enter keyboard event', async () => {
      render((
        <DatePicker
          name="startDate"
          label="시작일"
          value="2026-11-06"
          format={format}
          onChangeValue={handleChange}
        />
      ));

      const input = screen.getByLabelText('시작일');
      expect(input).toHaveValue(display);

      fireEvent.focus(input);
      fireEvent.input(input, { target: { value: typed } });
      fireEvent.keyDown(input, { key: 'Enter' });

      await waitFor(() => expect(handleChange).toHaveBeenCalledWith({
        name: 'startDate',
        value: '2026-12-25',
      }));
    });
  });

  it('renders default placeholder', () => {
    render((
      <DatePicker
        name="startDate"
        label="시작일"
        value=""
        onChangeValue={handleChange}
      />
    ));

    expect(screen.getByLabelText('시작일')).toHaveAttribute('placeholder', 'YYYY-MM-DD');
  });

  it('renders Korean weekdays and month', async () => {
    render((
      <DatePicker
        name="startDate"
        label="시작일"
        value="2026-11-06"
        onChangeValue={handleChange}
      />
    ));

    fireEvent.click(screen.getByRole('button', { name: '달력 열기' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 11월');
    });

    const weekdays = screen.getAllByRole('columnheader', { hidden: true })
                           .map((header) => header.textContent);

    expect(weekdays).toEqual(['일', '월', '화', '수', '목', '금', '토']);
  });

  it('listens for day select event', async () => {
    render((
      <DatePicker
        name="startDate"
        label="시작일"
        value="2026-11-06"
        onChangeValue={handleChange}
      />
    ));

    fireEvent.click(screen.getByRole('button', { name: '달력 열기' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 11월');
    });

    fireEvent.click(screen.getByText('15'));

    await waitFor(() => expect(handleChange).toHaveBeenCalledWith({
      name: 'startDate',
      value: '2026-11-15',
    }));
  });

  context('with invalid date type', () => {
    it.each(['202616', '2026x11y15', '-2026-11-15', '2026--11-15'])(
      'rejects %s on Enter', async (typed) => {
        render((
          <DatePicker
            name="startDate"
            label="시작일"
            value="2026-11-06"
            onChangeValue={handleChange}
          />
        ));

        const input = screen.getByLabelText('시작일');

        fireEvent.focus(input);
        fireEvent.input(input, { target: { value: typed } });
        await act(async () => {
          fireEvent.keyDown(input, { key: 'Enter' });
        });

        expect(handleChange).not.toHaveBeenCalled();
      });
  });

  context('with invalid value', () => {
    it.each(['2026-13-40', '2026-1-6', '20261106', '2026.11.06'])(
      'renders empty input for %s', (value) => {
        render((
          <DatePicker
            name="startDate"
            label="시작일"
            value={value}
            onChangeValue={handleChange}
          />
        ));

        expect(screen.getByLabelText('시작일')).toHaveValue('');
      });
  });

  context('with same field name', () => {
    it('links each input to its own label and error', () => {
      render((
        <>
          <DatePicker
            name="startDate"
            label="예약일"
            value="2026-11-06"
            errorMessage="예약일 오류"
            onChangeValue={handleChange}
          />
          <DatePicker
            name="startDate"
            label="방문일"
            value="2026-11-06"
            errorMessage="방문일 오류"
            onChangeValue={handleChange}
          />
        </>
      ));

      const booking = screen.getByLabelText('예약일');
      const visit = screen.getByLabelText('방문일');
      expect(booking.id).not.toBe(visit.id);
      expect(booking).toHaveAccessibleDescription('예약일 오류');
      expect(visit).toHaveAccessibleDescription('방문일 오류');
    });
  });

  context('with error message', () => {
    it('renders error message and marks input invalid', () => {
      render((
        <DatePicker
          name="startDate"
          label="시작일"
          value="2026-11-06"
          errorMessage="날짜를 선택해 주세요"
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByRole('alert')).toHaveTextContent('날짜를 선택해 주세요');
      expect(screen.getByLabelText('시작일')).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByLabelText('시작일'))
        .toHaveAttribute('aria-describedby', screen.getByRole('alert').id);
    });
  });

  context('with hasError', () => {
    it('marks input invalid and omits message', () => {
      render((
        <DatePicker
          name="startDate"
          label="시작일"
          value="2026-11-06"
          hasError
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByLabelText('시작일')).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByLabelText('시작일')).not.toHaveAttribute('aria-describedby');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  context('when disabled', () => {
    it('disables input and trigger', () => {
      render((
        <DatePicker
          name="startDate"
          label="시작일"
          value="2026-11-06"
          disabled
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByLabelText('시작일')).toBeDisabled();
      expect(screen.getByRole('button', { name: '달력 열기' })).toBeDisabled();
    });
  });

  context('when required', () => {
    it('marks input required', () => {
      render((
        <DatePicker
          name="startDate"
          label="시작일"
          value="2026-11-06"
          required
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByLabelText('시작일')).toBeRequired();
    });
  });
});
