import { fireEvent, render, screen } from '@testing-library/react';

import { VerificationCodeField } from './VerificationCodeField';

const context = describe;

describe('VerificationCodeField', () => {
  const handleChangeValue = jest.fn();
  const handleClickButton = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  context('without timer or error', () => {
    it('renders numeric code input and focusable action button', () => {
      render((
        <VerificationCodeField
          name="code"
          label="인증번호"
          value=""
          buttonLabel="재전송"
          placeholder="인증번호 6자리"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      const input = screen.getByRole('textbox', { name: '인증번호' });
      const button = screen.getByRole('button', { name: '재전송' });

      expect(input).toHaveAttribute('placeholder', '인증번호 6자리');
      expect(input).toHaveAttribute('inputmode', 'numeric');
      expect(input).toHaveAttribute('autocomplete', 'one-time-code');
      expect(input).not.toHaveAttribute('aria-invalid');
      expect(input).not.toHaveAttribute('aria-describedby');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(screen.queryByRole('timer')).not.toBeInTheDocument();
      expect(input.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(button.tabIndex).toBe(0);
      button.focus();
      expect(button).toHaveFocus();
    });
  });

  context('when value changes', () => {
    it('passes field name and code to onChangeValue', () => {
      render((
        <VerificationCodeField
          name="code"
          label="인증번호"
          value=""
          buttonLabel="재전송"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      fireEvent.change(screen.getByRole('textbox', { name: '인증번호' }), {
        target: { value: '123456' },
      });

      expect(handleChangeValue).toHaveBeenCalledWith({ name: 'code', value: '123456' });
    });
  });

  context('when resend button is pressed', () => {
    it('calls onClickButton and prevents form submission', () => {
      const handleSubmit = jest.fn((event: { preventDefault: () => void }) => event.preventDefault());

      render((
        <form onSubmit={handleSubmit}>
          <VerificationCodeField
            name="code"
            label="인증번호"
            value=""
            buttonLabel="재전송"
            onChangeValue={handleChangeValue}
            onClickButton={handleClickButton}
          />
        </form>
      ));

      fireEvent.click(screen.getByRole('button', { name: '재전송' }));

      expect(handleClickButton).toHaveBeenCalledTimes(1);
      expect(handleSubmit).not.toHaveBeenCalled();
    });
  });

  context('with remaining time', () => {
    it('announces remaining time in input description', () => {
      render((
        <VerificationCodeField
          name="code"
          label="인증번호"
          value=""
          buttonLabel="재전송"
          remainingTime="02:59"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByRole('timer')).toHaveTextContent('남은 시간 02:59');
      expect(screen.getByRole('textbox', { name: '인증번호' })).toHaveAccessibleDescription('남은 시간 02:59');
    });
  });

  context('with same field name', () => {
    it('links each input to its own label, error message and timer', () => {
      render((
        <>
          <VerificationCodeField
            name="code"
            label="첫 번째 인증번호"
            value=""
            buttonLabel="재전송"
            errorMessage="첫 번째 코드 오류"
            remainingTime="01:00"
            onChangeValue={handleChangeValue}
            onClickButton={handleClickButton}
          />
          <VerificationCodeField
            name="code"
            label="두 번째 인증번호"
            value=""
            buttonLabel="재전송"
            errorMessage="두 번째 코드 오류"
            remainingTime="02:00"
            onChangeValue={handleChangeValue}
            onClickButton={handleClickButton}
          />
        </>
      ));

      const first = screen.getByRole('textbox', { name: '첫 번째 인증번호' });
      const second = screen.getByRole('textbox', { name: '두 번째 인증번호' });

      expect(first.id).not.toBe(second.id);
      expect(first).toHaveAttribute('aria-invalid', 'true');
      expect(second).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getAllByRole('alert')).toHaveLength(2);
      expect(first).toHaveAccessibleDescription('첫 번째 코드 오류 남은 시간 01:00');
      expect(second).toHaveAccessibleDescription('두 번째 코드 오류 남은 시간 02:00');
    });
  });

  context('with error state only', () => {
    it('marks input invalid and omits error description', () => {
      render((
        <VerificationCodeField
          name="code"
          label="인증번호"
          value=""
          buttonLabel="재전송"
          hasError
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      const input = screen.getByRole('textbox', { name: '인증번호' });
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).not.toHaveAttribute('aria-describedby');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  context('when input is disabled', () => {
    it('keeps resend button enabled', () => {
      render((
        <VerificationCodeField
          name="code"
          label="인증번호"
          value=""
          buttonLabel="재전송"
          disabled
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByRole('textbox', { name: '인증번호' })).toBeDisabled();
      expect(screen.getByRole('button', { name: '재전송' })).toBeEnabled();
    });
  });

  context('when resend button is disabled', () => {
    it('keeps input enabled', () => {
      render((
        <VerificationCodeField
          name="code"
          label="인증번호"
          value=""
          buttonLabel="재전송"
          buttonDisabled
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByRole('button', { name: '재전송' })).toBeDisabled();
      expect(screen.getByRole('textbox', { name: '인증번호' })).toBeEnabled();
    });
  });
});
