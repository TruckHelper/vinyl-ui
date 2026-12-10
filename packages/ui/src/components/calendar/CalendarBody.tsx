'use client';

import { CalendarDayGrid } from './CalendarDayGrid';
import { CalendarHeader } from './CalendarHeader';
import { CalendarMonthGrid } from './CalendarMonthGrid';
import { CalendarView } from './CalendarView';
import { CalendarYearGrid } from './CalendarYearGrid';

export function CalendarBody() {
  return (
    <>
      <CalendarView view="day">
        <CalendarHeader />
        <CalendarDayGrid />
      </CalendarView>
      <CalendarView view="month">
        <CalendarHeader />
        <CalendarMonthGrid />
      </CalendarView>
      <CalendarView view="year">
        <CalendarHeader />
        <CalendarYearGrid />
      </CalendarView>
    </>
  );
}
