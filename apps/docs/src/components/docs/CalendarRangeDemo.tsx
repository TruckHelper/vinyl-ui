'use client';

import { useState } from 'react';

import { Calendar } from '@bigmobility/vinyl-ui/calendar';

export default function CalendarRangeDemo() {
  const [period, setPeriod] = useState<[string, string]>(['', '']);

  return (
    <Calendar
      selectionMode="range"
      value={period}
      onChangeValue={setPeriod}
    />
  );
}
