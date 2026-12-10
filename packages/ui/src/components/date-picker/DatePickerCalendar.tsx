'use client';

import { DatePicker as ArkDatePicker, Portal } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { CalendarBody } from '../calendar/CalendarBody';

const Content = styled(ArkDatePicker.Content, {
  base: {
    zIndex: 'dropdown',
    padding: '16',
    border: '1px solid',
    borderColor: 'layout.default-line',
    borderRadius: '16',
    backgroundColor: 'layout.bg-light',
    boxShadow: 'floating',
    outline: 'none',
  },
});

export function DatePickerCalendar() {
  return (
    <Portal>
      <ArkDatePicker.Positioner>
        <Content>
          <CalendarBody />
        </Content>
      </ArkDatePicker.Positioner>
    </Portal>
  );
}
