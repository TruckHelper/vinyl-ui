import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import {
  Calendar,
  CalendarDayCell,
  CalendarDayGrid,
  CalendarHeader,
  CalendarNextTrigger,
  CalendarPrevTrigger,
  CalendarView,
  CalendarViewTrigger,
  CalendarWeekRow,
  useCalendarWeeks,
} from '../../calendar';

const context = describe;

function BookingDays() {
  const weeks = useCalendarWeeks();

  return (
    <CalendarDayGrid>
      {weeks.map((week) => (
        <CalendarWeekRow key={week[0]?.toString()}>
          {week.map((date) => (
            <CalendarDayCell
              key={date.toString()}
              value={date}
            >
              <time dateTime={date.toString()}>{date.day}</time>
              {date.toString() === '2026-11-07' && <strong>예약 가능</strong>}
            </CalendarDayCell>
          ))}
        </CalendarWeekRow>
      ))}
    </CalendarDayGrid>
  );
}

describe('Calendar', () => {
  context('with single selection', () => {
    it('emits selected date and displays controlled value inline', async () => {
      const handleChange = jest.fn();
      const { rerender } = render((
        <Calendar
          value="2026-11-06"
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 11월');
      fireEvent.click(screen.getByText('15'));
      await waitFor(() => expect(handleChange).toHaveBeenCalledWith('2026-11-15'));

      rerender((
        <Calendar
          value="2026-11-15"
          onChangeValue={handleChange}
        />
      ));

      expect(screen.getByRole('gridcell', { selected: true })).toHaveTextContent('15');
      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toBeVisible();
    });

    it('navigates months and switches to year selection', async () => {
      render((
        <Calendar
          value="2026-11-06"
          onChangeValue={jest.fn()}
        />
      ));

      fireEvent.click(screen.getByRole('button', { name: '다음 달' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 12월'));

      fireEvent.click(screen.getByRole('button', { name: '이전 달' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('2026년 11월'));

      fireEvent.click(screen.getByRole('button', { name: '월 선택으로 전환' }));
      fireEvent.click(await screen.findByRole('button', { name: '연도 선택으로 전환' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '연도 선택으로 전환' })).toHaveTextContent('2020년 ~ 2029년'));
    });
  });

  context('with custom day view', () => {
    it('renders custom header and selects decorated day using keyboard', async () => {
      const handleChange = jest.fn();
      render((
        <Calendar
          value="2026-11-06"
          onChangeValue={handleChange}
        >
          <CalendarView view="day">
            <CalendarHeader>
              <CalendarPrevTrigger>지난 달</CalendarPrevTrigger>
              <CalendarViewTrigger>예약일 선택</CalendarViewTrigger>
              <CalendarNextTrigger>다가오는 달</CalendarNextTrigger>
            </CalendarHeader>
            <BookingDays />
          </CalendarView>
        </Calendar>
      ));

      expect(screen.getByRole('button', { name: '월 선택으로 전환' })).toHaveTextContent('예약일 선택');
      const selectedDay = within(screen.getByRole('gridcell', { selected: true })).getByRole('button');
      expect(within(selectedDay).getByText('6')).toHaveAttribute('datetime', '2026-11-06');
      act(() => selectedDay.focus());

      fireEvent.keyDown(selectedDay, { key: 'ArrowRight' });
      const availableDay = screen.getByText('예약 가능');
      expect(availableDay).toBeVisible();
      await waitFor(() => expect(document.activeElement).toContainElement(availableDay));
      fireEvent.keyDown(document.activeElement as Element, { key: 'Enter' });

      await waitFor(() => expect(handleChange).toHaveBeenCalledWith('2026-11-07'));

      fireEvent.click(screen.getByRole('button', { name: '다음 달' }));
      await waitFor(() => expect(screen.getByText('15')).toHaveAttribute('datetime', '2026-12-15'));
      expect(screen.queryByText('예약 가능')).toBeNull();
    });
  });

  context('with range selection', () => {
    it('emits start date followed by completed range', async () => {
      const handleChange = jest.fn();
      const { rerender } = render((
        <Calendar
          selectionMode="range"
          value={['2026-11-01', '2026-11-02']}
          onChangeValue={handleChange}
        />
      ));

      fireEvent.click(screen.getByText('10'));
      await waitFor(() => expect(handleChange).toHaveBeenCalledWith(['2026-11-10', '']));

      rerender((
        <Calendar
          selectionMode="range"
          value={['2026-11-10', '']}
          onChangeValue={handleChange}
        />
      ));

      fireEvent.click(screen.getByText('14'));
      await waitFor(() => expect(handleChange).toHaveBeenLastCalledWith(['2026-11-10', '2026-11-14']));
    });
  });
});
