import { createRef } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { UnitField } from './UnitField';

const context = describe;

describe('UnitField', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const handleChangeValue = jest.fn();

  it('renders label, placeholder and unit text', () => {
    render((
      <UnitField
        label="무게"
        name="weight"
        value=""
        unit="kg"
        placeholder="무게를 입력하세요"
        onChangeValue={handleChangeValue}
      />
    ));

    expect(screen.getByLabelText('무게')).toHaveAttribute('placeholder', '무게를 입력하세요');
    expect(screen.getByText('kg')).toBeInTheDocument();
  });

  context('with same field name', () => {
    it('links each input to its own label and unit', () => {
      render((
        <>
          <UnitField
            label="발송 무게"
            name="weight"
            value="1"
            unit="kg"
            onChangeValue={handleChangeValue}
          />
          <UnitField
            label="포장 무게"
            name="weight"
            value="200"
            unit="g"
            onChangeValue={handleChangeValue}
          />
        </>
      ));

      const shipment = screen.getByRole('textbox', { name: '발송 무게' });
      const packaging = screen.getByRole('textbox', { name: '포장 무게' });

      expect(shipment.id).not.toBe(packaging.id);
      expect(shipment).toHaveAccessibleDescription('kg');
      expect(packaging).toHaveAccessibleDescription('g');
    });
  });

  it('applies input mode', () => {
    render((
      <UnitField
        label="무게"
        name="weight"
        value=""
        unit="kg"
        inputMode="decimal"
        onChangeValue={handleChangeValue}
      />
    ));

    expect(screen.getByLabelText('무게')).toHaveAttribute('inputmode', 'decimal');
  });

  it('forwards ref to input element', () => {
    const ref = createRef<HTMLInputElement>();

    render((
      <UnitField
        ref={ref}
        label="무게"
        name="weight"
        value=""
        unit="kg"
        onChangeValue={handleChangeValue}
      />
    ));

    expect(ref.current).toBe(screen.getByLabelText('무게'));
  });

  context('when value changes', () => {
    it('passes field name and value to onChangeValue', () => {
      render((
        <UnitField
          label="무게"
          name="weight"
          value=""
          unit="kg"
          onChangeValue={handleChangeValue}
        />
      ));

      fireEvent.change(screen.getByLabelText('무게'), {
        target: { value: '12' },
      });

      expect(handleChangeValue).toHaveBeenCalledWith({
        name: 'weight',
        value: '12',
      });
    });
  });

  context('when required', () => {
    it('marks label and input as required', () => {
      render((
        <UnitField
          label="무게"
          name="weight"
          value=""
          unit="kg"
          required
          onChangeValue={handleChangeValue}
        />
      ));

      expect(screen.getByText('무게')).toHaveAttribute('data-required', 'true');
      expect(screen.getByLabelText('무게')).toBeRequired();
    });
  });

  context('when disabled', () => {
    it('disables input', () => {
      render((
        <UnitField
          label="무게"
          name="weight"
          value=""
          unit="kg"
          disabled
          onChangeValue={handleChangeValue}
        />
      ));

      expect(screen.getByLabelText('무게')).toBeDisabled();
    });
  });

  context('with error', () => {
    it('renders error message', () => {
      render((
        <UnitField
          label="무게"
          name="weight"
          value="0"
          unit="kg"
          errorMessage="0보다 큰 값을 입력하세요"
          onChangeValue={handleChangeValue}
        />
      ));

      const input = screen.getByLabelText('무게');

      expect(screen.getByRole('alert')).toHaveTextContent('0보다 큰 값을 입력하세요');
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAccessibleDescription('kg 0보다 큰 값을 입력하세요');
    });
  });

  context('with hasError only', () => {
    it('marks input invalid and references only unit text', () => {
      render((
        <UnitField
          label="무게"
          name="weight"
          value="0"
          unit="kg"
          hasError
          onChangeValue={handleChangeValue}
        />
      ));

      const input = screen.getByRole('textbox', { name: '무게' });

      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAttribute('aria-describedby', screen.getByText('kg').id);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });
});
