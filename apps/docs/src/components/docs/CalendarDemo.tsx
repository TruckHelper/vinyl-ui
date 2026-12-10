'use client';

import { useId, useState } from 'react';

import {
  Calendar,
  CalendarDayCell,
  CalendarDayGrid,
  CalendarHeader,
  CalendarMonthGrid,
  CalendarNextTrigger,
  CalendarPrevTrigger,
  CalendarView,
  CalendarViewTrigger,
  CalendarWeekRow,
  CalendarYearGrid,
  useCalendarWeeks,
} from '@bigmobility/vinyl-ui/calendar';

import { styled } from 'styled-system/jsx';

const DayContent = styled('span', {
  base: {
    display: 'grid',
    height: '100%',
    gridTemplateRows: 'repeat(2, 1fr)',
    placeItems: 'center',
    whiteSpace: 'nowrap',
  },
});

const Count = styled('span', {
  base: { textStyle: 'body.xsmall-light' },
});

const ScreenReaderText = styled('span', {
  base: { srOnly: true },
});

const reservationLabels: Readonly<Record<string, string>> = {
  '2026-11-06': '2건',
  '2026-11-10': '1건',
  '2026-11-14': '3건',
};

function ReservationDayGrid() {
  const weeks = useCalendarWeeks();
  const descriptionPrefix = useId();

  return (
    <CalendarDayGrid>
      {weeks.map((week) => (
        <CalendarWeekRow key={week[0]?.toString()}>
          {week.map((day) => {
            const date = day.toString();
            const label = reservationLabels[date];
            const descriptionId = label ? `${descriptionPrefix}-${date}` : undefined;

            return (
              <CalendarDayCell
                key={date}
                value={day}
                aria-describedby={descriptionId}
              >
                <DayContent>
                  <span>{day.day}</span>
                  {label && (
                    <Count id={descriptionId}>
                      <ScreenReaderText>예약 </ScreenReaderText>
                      {label}
                    </Count>
                  )}
                </DayContent>
              </CalendarDayCell>
            );
          })}
        </CalendarWeekRow>
      ))}
    </CalendarDayGrid>
  );
}

export default function CalendarDemo({ showReservations = false }: { showReservations?: boolean }) {
  const [value, setValue] = useState('2026-11-06');

  if (!showReservations) {
    return (
      <Calendar
        value={value}
        onChangeValue={setValue}
      />
    );
  }

  return (
    <div>
      <Calendar
        value={value}
        onChangeValue={setValue}
      >
        <CalendarView view="day">
          <CalendarHeader>
            <CalendarViewTrigger />
            <div>
              <CalendarPrevTrigger />
              <CalendarNextTrigger />
            </div>
          </CalendarHeader>
          <ReservationDayGrid />
        </CalendarView>
        <CalendarView view="month">
          <CalendarHeader />
          <CalendarMonthGrid />
        </CalendarView>
        <CalendarView view="year">
          <CalendarHeader />
          <CalendarYearGrid />
        </CalendarView>
      </Calendar>
      <output>{value} 예약 {reservationLabels[value] ?? '0건'}</output>
    </div>
  );
}
