import { fireEvent, render, screen } from '@testing-library/react';

import { AddressField } from './AddressField';

const context = describe;

describe('AddressField', () => {
  const handleChangeValue = jest.fn();
  const handleClickButton = jest.fn();
  const emptyValue = { zipCode: '', address1: '', address2: '' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search control and address fields', () => {
    render((
      <AddressField
        name="address"
        label="주소"
        value={emptyValue}
        buttonLabel="주소 검색"
        addressPlaceholder="주소 검색"
        detailPlaceholder="상세 주소 입력"
        onChangeValue={handleChangeValue}
        onClickButton={handleClickButton}
      />
    ));

    const address = screen.getByRole('textbox', { name: '주소' });
    const detail = screen.getByRole('textbox', { name: 'Address detail' });
    const button = screen.getByRole('button', { name: '주소 검색' });

    expect(address).toHaveAttribute('placeholder', '주소 검색');
    expect(address).toHaveAttribute('readonly');
    expect(detail).toHaveAttribute('placeholder', '상세 주소 입력');
    expect(detail).not.toHaveAttribute('readonly');
    expect(detail).not.toHaveAttribute('aria-invalid');
    expect(button.tabIndex).toBe(0);
    expect(button).toBeEnabled();
  });

  it('listens for button click event', () => {
    const handleSubmit = jest.fn((event) => event.preventDefault());

    render((
      <form onSubmit={handleSubmit}>
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      </form>
    ));

    fireEvent.click(screen.getByRole('button', { name: '주소 검색' }));

    expect(handleClickButton).toHaveBeenCalledTimes(1);
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  context('when required', () => {
    it('marks address label and keeps detail optional', () => {
      render((
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          required
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByText('주소')).toHaveAttribute('data-required', 'true');
      expect(screen.getByRole('textbox', { name: 'Address detail' })).not.toBeRequired();
    });
  });

  context('with same field name', () => {
    it('links inputs to their own labels and error message', () => {
      render((
        <>
          <AddressField
            name="address"
            label="청구지"
            value={emptyValue}
            buttonLabel="주소 검색"
            errorMessage="청구지를 확인하세요"
            onChangeValue={handleChangeValue}
            onClickButton={handleClickButton}
          />
          <AddressField
            name="address"
            label="배송지"
            value={emptyValue}
            buttonLabel="주소 검색"
            errorMessage="배송지를 확인하세요"
            onChangeValue={handleChangeValue}
            onClickButton={handleClickButton}
          />
        </>
      ));

      expect(screen.getAllByRole('alert')).toHaveLength(2);
      const inputs = screen.getAllByRole('textbox');
      expect(new Set(inputs.map((input) => input.id)).size).toBe(4);
      inputs.forEach((input) => expect(input).toHaveAttribute('aria-invalid', 'true'));

      expect(screen.getByRole('textbox', { name: '청구지' }))
        .toHaveAccessibleDescription('청구지를 확인하세요');
      expect(screen.getByRole('textbox', { name: 'Address detail', description: '청구지를 확인하세요' }))
        .toBeInTheDocument();
      expect(screen.getByRole('textbox', { name: '배송지' }))
        .toHaveAccessibleDescription('배송지를 확인하세요');
      expect(screen.getByRole('textbox', { name: 'Address detail', description: '배송지를 확인하세요' }))
        .toBeInTheDocument();
    });
  });

  context('when fields are disabled', () => {
    it('disables address fields only', () => {
      render((
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          disabled
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      screen.getAllByRole('textbox').forEach((input) => expect(input).toBeDisabled());
      expect(screen.getByRole('button', { name: '주소 검색' })).toBeEnabled();
    });
  });

  context('when search button is disabled', () => {
    it('disables search button only', () => {
      render((
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          buttonDisabled
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByRole('button', { name: '주소 검색' })).toBeDisabled();
      screen.getAllByRole('textbox').forEach((input) => expect(input).toBeEnabled());
    });
  });
});
