import type { ComponentProps } from 'react';

export function DynamicIcon({ name, ...props }: ComponentProps<'svg'> & { name: string }) {
  return (
    <svg
      data-testid="icon"
      data-name={name}
      {...props}
    />
  );
}

export const dynamicIconImports = {
  calendar: () => Promise.resolve({}),
  check: () => Promise.resolve({}),
  'chevron-down': () => Promise.resolve({}),
  'chevron-left': () => Promise.resolve({}),
  'chevron-right': () => Promise.resolve({}),
  'chevron-up': () => Promise.resolve({}),
  'chevrons-left': () => Promise.resolve({}),
  'chevrons-right': () => Promise.resolve({}),
  eye: () => Promise.resolve({}),
  'eye-off': () => Promise.resolve({}),
  file: () => Promise.resolve({}),
  'file-x': () => Promise.resolve({}),
  info: () => Promise.resolve({}),
  minus: () => Promise.resolve({}),
  paperclip: () => Promise.resolve({}),
  upload: () => Promise.resolve({}),
  user: () => Promise.resolve({}),
  x: () => Promise.resolve({}),
};
