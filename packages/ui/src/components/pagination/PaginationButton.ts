'use client';

import { styled } from 'styled-system/jsx/factory';

export const buttonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  minWidth: '2.4rem',
  height: '2.4rem',
  borderRadius: '8',
  backgroundColor: 'transparent',
  color: 'text.soft',
  cursor: 'pointer',
  transitionProperty: 'background-color, color',
  transitionDuration: '0.2s',
  _hover: { backgroundColor: 'layout.bg-light-gray' },
  _enabled: {
    _active: {
      backgroundColor: 'layout.primary-subtle',
      color: 'text.accent-primary',
    },
  },
  _focusVisible: {
    outline: '2px solid',
    outlineColor: 'layout.highlight-line',
    outlineOffset: '2px',
  },
  _disabled: {
    backgroundColor: 'layout.bg-disable',
    color: 'text.disable',
    cursor: 'not-allowed',
    _hover: { backgroundColor: 'layout.bg-disable' },
  },
} as const;

export const TriggerButton = styled('button', {
  base: {
    ...buttonStyle,
    fontSize: '2rem',
  },
});
