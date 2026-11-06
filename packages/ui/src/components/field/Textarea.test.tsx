import { fireEvent, render, screen } from '@testing-library/react';

import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('listens for multiline text change event', () => {
    const handleChange = jest.fn();

    render((
      <Textarea
        aria-label="Note"
        onChange={handleChange}
      />
    ));

    const textarea = screen.getByRole('textbox', { name: 'Note' });

    fireEvent.change(textarea, { target: { value: 'first line\nsecond line' } });

    expect(textarea).toBeInstanceOf(HTMLTextAreaElement);
    expect(textarea).toHaveValue('first line\nsecond line');
    expect(handleChange).toHaveBeenCalled();
  });
});
