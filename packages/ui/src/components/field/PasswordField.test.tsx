import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { PasswordField } from './PasswordField';

const context = describe;

describe('PasswordField', () => {
  function getToggle() {
    return screen.getByRole('button', { name: 'Show password' });
  }

  it('renders label and placeholder', () => {
    render((
      <PasswordField
        label="Password"
        name="password"
        value=""
        placeholder="Enter password"
        onChangeValue={jest.fn()}
      />
    ));

    const input = screen.getByLabelText('Password');

    expect(input).toHaveAttribute('placeholder', 'Enter password');
    expect(input).toHaveAttribute('type', 'password');
    expect(input).toHaveAttribute('name', 'password');
    expect(input).toHaveAttribute('autocomplete', 'current-password');
  });

  context('with same field name', () => {
    it('links each label and toggle to its own input', () => {
      render((
        <>
          <PasswordField
            label="First password"
            name="password"
            value=""
            onChangeValue={jest.fn()}
          />
          <PasswordField
            label="Second password"
            name="password"
            value=""
            onChangeValue={jest.fn()}
          />
        </>
      ));

      const first = screen.getByLabelText('First password');
      const second = screen.getByLabelText('Second password');
      const [firstToggle, secondToggle] = screen.getAllByRole('button', { name: 'Show password' });

      expect(first.id).not.toBe(second.id);
      expect(firstToggle).toHaveAttribute('aria-controls', first.id);
      expect(secondToggle).toHaveAttribute('aria-controls', second.id);
    });
  });

  it('listens for change event', () => {
    const handleChangeValue = jest.fn();

    render((
      <PasswordField
        label="Password"
        name="password"
        value=""
        onChangeValue={handleChangeValue}
      />
    ));

    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });

    expect(handleChangeValue).toHaveBeenCalledWith({ name: 'password', value: 'secret' });
  });

  context('when hidden toggle is unchecked', () => {
    it('reveals password', async () => {
      render((
        <PasswordField
          label="Password"
          name="password"
          value=""
          onChangeValue={jest.fn()}
        />
      ));

      const input = screen.getByLabelText('Password');
      const toggle = getToggle();
      expect(toggle).toHaveAttribute('aria-pressed', 'false');

      fireEvent.click(toggle);
      await waitFor(() => expect(input).toHaveAttribute('type', 'text'));
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
      expect(screen.getByTestId('icon')).toHaveAttribute('data-name', 'eye');
    });
  });

  context('when disabled', () => {
    it('disables input and toggle', () => {
      render((
        <PasswordField
          label="Password"
          name="password"
          value=""
          disabled
          onChangeValue={jest.fn()}
        />
      ));

      expect(screen.getByLabelText('Password')).toBeDisabled();
      expect(getToggle()).toBeDisabled();
    });
  });

  context('when required', () => {
    it('marks input as required', () => {
      render((
        <PasswordField
          label="Password"
          name="password"
          value=""
          required
          onChangeValue={jest.fn()}
        />
      ));

      expect(screen.getByLabelText('Password')).toBeRequired();
    });
  });

  context('with error message', () => {
    it('marks input invalid and renders error message', () => {
      render((
        <PasswordField
          label="Password"
          name="password"
          value=""
          errorMessage="Check password"
          onChangeValue={jest.fn()}
        />
      ));

      const input = screen.getByLabelText('Password');
      const alert = screen.getByRole('alert');

      expect(alert).toHaveTextContent('Check password');
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAttribute('aria-describedby', alert.id);
    });
  });
});
