import { createRef } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { AddressField } from './AddressField';

const context = describe;

describe('AddressField', () => {
  const handleChangeValue = jest.fn();
  const handleClickButton = jest.fn();
  const emptyValue = { zipCode: '', address1: '', address2: '' };
  const searchResult = { zipCode: '12345', address1: '예시로 1', address2: '' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search control between read-only address and editable detail', () => {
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
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(address.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(button.compareDocumentPosition(detail) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(button.tabIndex).toBe(0);
    expect(button).toBeEnabled();
  });

  context('without label or placeholder', () => {
    it('provides default accessible name for address input', () => {
      render((
        <AddressField
          name="address"
          value={emptyValue}
          buttonLabel="주소 검색"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByRole('textbox', { name: 'Address' })).toHaveAttribute('readonly');
    });
  });

  context('when search returns address', () => {
    it('displays search result and preserves it on detail change', () => {
      const { rerender } = render((
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      rerender((
        <AddressField
          name="address"
          label="주소"
          value={{ ...searchResult, address2: '1층' }}
          buttonLabel="주소 검색"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      const detail = screen.getByRole('textbox', { name: 'Address detail' });

      expect(screen.getByRole('textbox', { name: '주소' })).toHaveValue('(12345) 예시로 1');
      expect(detail).toHaveValue('1층');

      fireEvent.change(detail, { target: { value: '2층' } });

      expect(handleChangeValue).toHaveBeenCalledWith({
        name: 'address',
        value: { ...searchResult, address2: '2층' },
      });
    });
  });

  context.each([
    { condition: 'without zip code', zipCode: '', address1: '예시로 1', expected: '예시로 1' },
    { condition: 'without address', zipCode: '12345', address1: '', expected: '(12345)' },
  ])('$condition', ({ zipCode, address1, expected }) => {
    it('displays available address information', () => {
      render((
        <AddressField
          name="address"
          label="주소"
          value={{ zipCode, address1, address2: '' }}
          buttonLabel="주소 검색"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.getByRole('textbox', { name: '주소' })).toHaveValue(expected);
    });
  });

  context('when search button is pressed', () => {
    it('calls onClickButton and skips form submission', () => {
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
  });

  context('with custom detail label', () => {
    it('forwards ref to labelled detail input', () => {
      const ref = createRef<HTMLInputElement>();
      render((
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          ref={ref}
          detailLabel="나머지 주소"
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(ref.current).toBe(screen.getByRole('textbox', { name: '나머지 주소' }));
    });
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
            detailLabel="청구지 상세"
            errorMessage="청구지를 확인하세요"
            onChangeValue={handleChangeValue}
            onClickButton={handleClickButton}
          />
          <AddressField
            name="address"
            label="배송지"
            value={emptyValue}
            buttonLabel="주소 검색"
            detailLabel="배송지 상세"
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

      expect(screen.getByRole('textbox', { name: '청구지' })).toHaveAccessibleDescription('청구지를 확인하세요');
      expect(screen.getByRole('textbox', { name: '청구지 상세' })).toHaveAccessibleDescription('청구지를 확인하세요');
      expect(screen.getByRole('textbox', { name: '배송지' })).toHaveAccessibleDescription('배송지를 확인하세요');
      expect(screen.getByRole('textbox', { name: '배송지 상세' })).toHaveAccessibleDescription('배송지를 확인하세요');
    });
  });

  context('with error state only', () => {
    it('marks both inputs invalid and omits error description', () => {
      render((
        <AddressField
          name="address"
          label="주소"
          value={emptyValue}
          buttonLabel="주소 검색"
          hasError
          onChangeValue={handleChangeValue}
          onClickButton={handleClickButton}
        />
      ));

      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      screen.getAllByRole('textbox').forEach((input) => {
        expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(input).not.toHaveAttribute('aria-describedby');
      });
    });
  });

  context('when inputs are disabled', () => {
    it('keeps search button enabled', () => {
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
    it('keeps both inputs enabled', () => {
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
