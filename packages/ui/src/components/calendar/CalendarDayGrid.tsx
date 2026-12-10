'use client';

import type { ReactNode } from 'react';

import { DatePicker as ArkDatePicker, useDatePickerContext } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { CalendarDayCell } from './CalendarDayCell';
import { CalendarWeekRow } from './CalendarWeekRow';

const Table = styled(ArkDatePicker.Table, {
  base: {
    width: '28rem',
    borderCollapse: 'collapse',
    borderSpacing: '0',
    tableLayout: 'fixed',
  },
});

const HeaderCell = styled(ArkDatePicker.TableHeader, {
  base: {
    textStyle: 'body.small-normal',
    width: '4rem',
    height: '4rem',
    padding: '0',
    color: 'text.soft',
    textAlign: 'center',
  },
});

export type CalendarDayGridProps = {
  className?: string;
  children?: ReactNode;
};

export function CalendarDayGrid({ children, className }: CalendarDayGridProps) {
  const datePicker = useDatePickerContext();

  return (
    <Table className={className}>
      <ArkDatePicker.TableHead>
        <ArkDatePicker.TableRow>
          {datePicker.weekDays.map((weekDay) => (
            <HeaderCell key={weekDay.long}>
              {weekDay.narrow}
            </HeaderCell>
          ))}
        </ArkDatePicker.TableRow>
      </ArkDatePicker.TableHead>
      <ArkDatePicker.TableBody>
        {children ?? datePicker.weeks.map((week) => (
          <CalendarWeekRow key={week[0]?.toString()}>
            {week.map((day) => (
              <CalendarDayCell
                key={day.toString()}
                value={day}
              />
            ))}
          </CalendarWeekRow>
        ))}
      </ArkDatePicker.TableBody>
    </Table>
  );
}
