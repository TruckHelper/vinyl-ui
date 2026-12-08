import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import type { ComboboxItemData } from './Combobox';
import { Combobox } from './Combobox';
import { ComboboxContent } from './ComboboxContent';
import { ComboboxControl } from './ComboboxControl';
import { ComboboxInput } from './ComboboxInput';
import { ComboboxItem } from './ComboboxItem';
import { ComboboxItemText } from './ComboboxItemText';

const context = describe;

const REGIONS: ComboboxItemData[] = [
  { label: '서울', value: 'seoul', group: '수도권' },
  { label: '인천', value: 'incheon', group: '수도권' },
  { label: '부산', value: 'busan', group: '경상권' },
  { label: '대구 (준비 중)', value: 'daegu', group: '경상권', disabled: true },
];

describe('Combobox', () => {
  const handleChange = jest.fn();

  beforeAll(() => {
    globalThis.ResizeObserver ??= class {
      observe() {
      }

      unobserve() {
      }

      disconnect() {
      }
    };
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders placeholder', () => {
    render((
      <Combobox
        items={REGIONS}
        name="region"
        value={[]}
        onChangeValue={handleChange}
      >
        <ComboboxControl>
          <ComboboxInput placeholder="지역 검색" />
        </ComboboxControl>
      </Combobox>
    ));

    expect(screen.getByRole('combobox')).toHaveAttribute('placeholder', '지역 검색');
  });

  it('renders label of selected value', async () => {
    render((
      <Combobox
        items={REGIONS}
        name="region"
        value={['busan']}
        onChangeValue={handleChange}
      >
        <ComboboxControl>
          <ComboboxInput />
        </ComboboxControl>
      </Combobox>
    ));

    await waitFor(() => expect(screen.getByRole('combobox')).toHaveValue('부산'));
  });

  it('renders full option list', async () => {
    render((
      <Combobox
        items={REGIONS}
        name="region"
        value={[]}
        onChangeValue={handleChange}
      >
        <ComboboxControl>
          <ComboboxInput />
        </ComboboxControl>
        <ComboboxContent>
          {REGIONS.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              <ComboboxItemText>{item.label}</ComboboxItemText>
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </Combobox>
    ));

    fireEvent.click(screen.getByRole('combobox'));

    expect(await screen.findByRole('option', { name: '서울' })).toBeVisible();
    expect(screen.getAllByRole('option')).toHaveLength(4);
  });

  it('filters options by typed text', async () => {
    render((
      <Combobox
        items={REGIONS}
        name="region"
        value={[]}
        onChangeValue={handleChange}
      >
        <ComboboxControl>
          <ComboboxInput />
        </ComboboxControl>
        <ComboboxContent>
          {REGIONS.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              <ComboboxItemText>{item.label}</ComboboxItemText>
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </Combobox>
    ));

    const input = screen.getByRole('combobox');

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: '부' } });

    expect(await screen.findByRole('option', { name: '부산' })).toBeVisible();
    expect(screen.getAllByRole('option')).toHaveLength(1);
  });

  it('selects highlighted option on Enter', async () => {
    render((
      <Combobox
        items={REGIONS}
        name="region"
        value={[]}
        onChangeValue={handleChange}
      >
        <ComboboxControl>
          <ComboboxInput />
        </ComboboxControl>
        <ComboboxContent>
          {REGIONS.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              <ComboboxItemText>{item.label}</ComboboxItemText>
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </Combobox>
    ));

    const input = screen.getByRole('combobox');

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: '인' } });

    await screen.findByRole('option', { name: '인천' });

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });

    await waitFor(() => expect(handleChange).toHaveBeenCalledWith({
      name: 'region',
      value: ['incheon'],
    }));
  });

  it('closes options on Escape', async () => {
    render((
      <Combobox
        items={REGIONS}
        name="region"
        value={[]}
        onChangeValue={handleChange}
      >
        <ComboboxControl>
          <ComboboxInput />
        </ComboboxControl>
        <ComboboxContent>
          {REGIONS.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              <ComboboxItemText>{item.label}</ComboboxItemText>
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </Combobox>
    ));

    const input = screen.getByRole('combobox');

    fireEvent.click(input);

    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'true'));

    await act(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
    fireEvent.keyDown(input, { key: 'Escape' });

    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'));
  });

  context('when multiple', () => {
    it('adds filtered option to previous selection', async () => {
      render((
        <Combobox
          items={REGIONS}
          name="region"
          value={['seoul']}
          multiple
          onChangeValue={handleChange}
        >
          <ComboboxControl>
            <ComboboxInput />
          </ComboboxControl>
          <ComboboxContent>
            {REGIONS.map((item) => (
              <ComboboxItem key={item.value} item={item}>
                <ComboboxItemText>{item.label}</ComboboxItemText>
              </ComboboxItem>
            ))}
          </ComboboxContent>
        </Combobox>
      ));

      const input = screen.getByRole('combobox');

      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: '부' } });

      fireEvent.click(await screen.findByRole('option', { name: '부산' }));

      await waitFor(() => expect(handleChange).toHaveBeenCalledWith({
        name: 'region',
        value: ['seoul', 'busan'],
      }));
    });
  });

  context('when option is disabled', () => {
    it('ignores option click', async () => {
      render((
        <Combobox
          items={REGIONS}
          name="region"
          value={[]}
          onChangeValue={handleChange}
        >
          <ComboboxControl>
            <ComboboxInput />
          </ComboboxControl>
          <ComboboxContent>
            {REGIONS.map((item) => (
              <ComboboxItem key={item.value} item={item}>
                <ComboboxItemText>{item.label}</ComboboxItemText>
              </ComboboxItem>
            ))}
          </ComboboxContent>
        </Combobox>
      ));

      fireEvent.click(screen.getByRole('combobox'));

      fireEvent.click(await screen.findByRole('option', { name: '대구 (준비 중)' }));

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  context('when disabled', () => {
    it('disables input', () => {
      render((
        <Combobox
          items={REGIONS}
          name="region"
          value={[]}
          disabled
          onChangeValue={handleChange}
        >
          <ComboboxControl>
            <ComboboxInput />
          </ComboboxControl>
        </Combobox>
      ));

      expect(screen.getByRole('combobox')).toBeDisabled();
    });
  });

  context('when has error', () => {
    it('marks input as invalid', () => {
      render((
        <Combobox
          items={REGIONS}
          name="region"
          value={[]}
          hasError
          onChangeValue={handleChange}
        >
          <ComboboxControl>
            <ComboboxInput />
          </ComboboxControl>
        </Combobox>
      ));

      expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    });
  });
});
