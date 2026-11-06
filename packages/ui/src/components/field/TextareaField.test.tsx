import { fireEvent, render, screen } from '@testing-library/react';

import { TextareaField } from './TextareaField';

const context = describe;

describe('TextareaField', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const handleChangeValue = jest.fn();

  it('renders label and placeholder', () => {
    const placeholder = 'Write a memo';

    render((
      <TextareaField
        label="memo"
        name="memo"
        value=""
        placeholder={placeholder}
        onChangeValue={handleChangeValue}
      />
    ));

    expect(screen.getByRole('textbox', { name: 'memo' }))
      .toHaveAttribute('placeholder', placeholder);
  });

  context.each([
    { condition: 'without rows', rows: undefined, expected: 2 },
    { condition: 'with custom rows', rows: 4, expected: 4 },
  ])('$condition', ({ rows, expected }) => {
    it('sets visible row count', () => {
      render((
        <TextareaField
          label="memo"
          name="memo"
          value=""
          rows={rows}
          onChangeValue={handleChangeValue}
        />
      ));

      expect(screen.getByRole('textbox', { name: 'memo' })).toHaveProperty('rows', expected);
    });
  });

  context('with same field name', () => {
    it('links each label', () => {
      render((
        <>
          <TextareaField
            label="First note"
            name="memo"
            value="first"
            onChangeValue={handleChangeValue}
          />
          <TextareaField
            label="Second note"
            name="memo"
            value="second"
            onChangeValue={handleChangeValue}
          />
        </>
      ));

      const first = screen.getByRole('textbox', { name: 'First note' });
      const second = screen.getByRole('textbox', { name: 'Second note' });

      expect(first).toHaveValue('first');
      expect(second).toHaveValue('second');
      expect(first.id).not.toBe(second.id);
    });
  });

  context('when required', () => {
    it('marks label and textarea as required', () => {
      render((
        <TextareaField
          label="memo"
          name="memo"
          value=""
          required
          onChangeValue={handleChangeValue}
        />
      ));

      expect(screen.getByText('memo')).toHaveAttribute('data-required', 'true');
      expect(screen.getByRole('textbox', { name: 'memo' })).toBeRequired();
    });
  });

  context('when disabled', () => {
    it('disables textarea', () => {
      render((
        <TextareaField
          label="memo"
          name="memo"
          value=""
          disabled
          onChangeValue={handleChangeValue}
        />
      ));

      expect(screen.getByRole('textbox', { name: 'memo' })).toBeDisabled();
    });
  });

  context('when multiline value changes', () => {
    it('passes field name and multiline value to onChangeValue', () => {
      render((
        <TextareaField
          label="memo"
          name="memo"
          value=""
          onChangeValue={handleChangeValue}
        />
      ));

      fireEvent.change(screen.getByRole('textbox', { name: 'memo' }), {
        target: { value: 'first line\nsecond line' },
      });

      expect(handleChangeValue).toHaveBeenCalledWith({
        name: 'memo',
        value: 'first line\nsecond line',
      });
    });
  });

  context('with error message', () => {
    it('marks textarea invalid and links error message', () => {
      const errorMessage = 'ERROR';

      render((
        <TextareaField
          label="memo"
          name="memo"
          value=""
          errorMessage={errorMessage}
          onChangeValue={handleChangeValue}
        />
      ));

      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent(errorMessage);

      const textarea = screen.getByRole('textbox', { name: 'memo' });

      expect(textarea).toHaveAttribute('aria-invalid', 'true');
      expect(textarea).toHaveAttribute('aria-describedby', alert.id);
    });
  });
});
