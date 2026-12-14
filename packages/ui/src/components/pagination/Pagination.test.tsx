import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import {
  Pagination,
  PaginationFirstTrigger,
  PaginationItem,
  PaginationLastTrigger,
  PaginationNextTrigger,
  PaginationPrevTrigger,
} from '../../pagination';

const context = describe;

describe('Pagination', () => {
  const handleChangePage = jest.fn();

  it('advances only the mobile group when moving from page five to six', () => {
    const { rerender } = render(<Pagination count={100} page={5} onChangePage={handleChangePage} />);

    expect(screen.getAllByRole('button', { name: 'page 5' })).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'page 6' })).toHaveAttribute('data-group', 'desktop');

    rerender(<Pagination count={100} page={6} onChangePage={handleChangePage} />);

    expect(screen.getByRole('button', { name: 'page 5' })).toHaveAttribute('data-group', 'desktop');
    expect(screen.getAllByRole('button', { name: 'page 6' })).toHaveLength(2);
  });

  beforeEach(() => {
    handleChangePage.mockClear();
  });

  it('marks the current page in both groups', () => {
    render((
      <Pagination
        count={250}
        page={3}
        onChangePage={handleChangePage}
      />
    ));

    expect(screen.getByRole('navigation', { name: 'pagination' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'page 3', current: 'page' })).toHaveLength(2);
    expect(screen.getAllByRole('button', { current: 'page' })).toHaveLength(2);
  });

  it.each([
    { page: 10, desktop: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], mobile: [6, 7, 8, 9, 10] },
    { page: 11, desktop: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], mobile: [11, 12, 13, 14, 15] },
    { page: 23, desktop: [21, 22, 23], mobile: [21, 22, 23] },
  ])('shows the desktop and mobile groups for page $page', ({ page, desktop, mobile }) => {
    render((
      <Pagination
        count={230}
        page={page}
        onChangePage={handleChangePage}
      />
    ));

    const buttons = screen.getAllByRole('button', { name: /page \d+/ });

    expect(buttons.filter((button) => button.dataset.group === 'desktop')
      .map((button) => Number(button.textContent))).toEqual(desktop);
    expect(buttons.filter((button) => button.dataset.group === 'mobile')
      .map((button) => Number(button.textContent))).toEqual(mobile);
  });

  it('shows the last page as current when the requested page is out of range', () => {
    render((
      <Pagination
        count={250}
        page={30}
        onChangePage={handleChangePage}
      />
    ));

    expect(screen.getAllByRole('button', { name: 'last page, page 25', current: 'page' })).toHaveLength(2);
  });

  it('renders no page numbers without items', () => {
    render((
      <Pagination
        count={0}
        page={1}
        onChangePage={handleChangePage}
      />
    ));

    expect(screen.queryByRole('button', { name: /page \d+/ })).not.toBeInTheDocument();
  });

  it('disables every trigger with a single page', () => {
    render((
      <Pagination
        count={10}
        page={1}
        onChangePage={handleChangePage}
      />
    ));

    expect(screen.getByRole('button', { name: 'first page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'previous page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'next page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'last page' })).toBeDisabled();
  });

  it('moves to the next group when the parent updates the page', async () => {
    const { rerender } = render((
      <Pagination
        count={250}
        page={10}
        onChangePage={handleChangePage}
      />
    ));

    fireEvent.click(screen.getByRole('button', { name: 'next page' }));

    await waitFor(() => expect(handleChangePage).toHaveBeenCalledWith({ page: 11 }));
    expect(screen.getAllByRole('button', { name: 'page 10', current: 'page' })).toHaveLength(2);

    rerender((
      <Pagination
        count={250}
        page={11}
        onChangePage={handleChangePage}
      />
    ));

    expect(screen.getAllByRole('button', { name: 'page 11', current: 'page' })).toHaveLength(2);
    expect(screen.queryByRole('button', { name: 'page 10' })).not.toBeInTheDocument();
  });

  it('requests page changes from both desktop and mobile page buttons', async () => {
    render((
      <Pagination
        count={250}
        page={1}
        onChangePage={handleChangePage}
      />
    ));

    const buttons = screen.getAllByRole('button', { name: 'page 2' });

    expect(buttons).toHaveLength(2);
    for (const button of buttons) {
      fireEvent.click(button);
      await waitFor(() => expect(handleChangePage).toHaveBeenCalledWith({ page: 2 }));
      handleChangePage.mockClear();
    }
  });

  it('navigates to the first, previous, next and last pages', async () => {
    render((
      <Pagination
        count={125}
        pageSize={5}
        page={5}
        onChangePage={handleChangePage}
      />
    ));

    fireEvent.click(screen.getByRole('button', { name: 'first page' }));
    await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 1 }));

    fireEvent.click(screen.getByRole('button', { name: 'previous page' }));
    await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 4 }));

    fireEvent.click(screen.getByRole('button', { name: 'next page' }));
    await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 6 }));

    fireEvent.click(screen.getByRole('button', { name: 'last page' }));
    await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 25 }));
  });

  it('disables first and previous triggers on the first page and skips them when focusing', () => {
    render((
      <Pagination
        count={250}
        page={1}
        onChangePage={handleChangePage}
      />
    ));

    const first = screen.getByRole('button', { name: 'first page' });
    const sixthPage = screen.getByRole('button', { name: 'page 6' });

    expect(first).toBeDisabled();
    expect(screen.getByRole('button', { name: 'previous page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'next page' })).toBeEnabled();

    first.focus();
    expect(first).not.toHaveFocus();

    sixthPage.focus();
    expect(sixthPage).toHaveFocus();
    expect(sixthPage).toHaveAttribute('type', 'button');
  });

  it('disables next and last triggers on the last page', () => {
    render((
      <Pagination
        count={250}
        page={25}
        onChangePage={handleChangePage}
      />
    ));

    expect(screen.getByRole('button', { name: 'next page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'last page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'previous page' })).toBeEnabled();
  });

  it('disables every button and ignores clicks when disabled', () => {
    render((
      <Pagination
        count={250}
        page={5}
        disabled
        onChangePage={handleChangePage}
      />
    ));

    screen.getAllByRole('button').forEach((button) => {
      expect(button).toBeDisabled();
      fireEvent.click(button);
    });

    expect(handleChangePage).not.toHaveBeenCalled();
  });

  context('with custom children', () => {
    it('navigates with custom first and last trigger content', async () => {
      render((
        <Pagination
          count={95}
          page={4}
          onChangePage={handleChangePage}
        >
          <PaginationFirstTrigger>처음</PaginationFirstTrigger>
          <PaginationLastTrigger>끝</PaginationLastTrigger>
        </Pagination>
      ));

      const first = screen.getByRole('button', { name: 'first page' });
      const last = screen.getByRole('button', { name: 'last page' });

      expect(first).toHaveTextContent('처음');
      expect(last).toHaveTextContent('끝');

      fireEvent.click(first);
      await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 1 }));

      fireEvent.click(last);
      await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 10 }));
    });

    it('navigates with just the previous and next triggers', async () => {
      render((
        <Pagination
          count={100}
          page={4}
          onChangePage={handleChangePage}
        >
          <PaginationPrevTrigger>이전</PaginationPrevTrigger>
          <PaginationNextTrigger>다음</PaginationNextTrigger>
        </Pagination>
      ));

      const previous = screen.getByRole('button', { name: 'previous page' });
      const next = screen.getByRole('button', { name: 'next page' });

      expect(screen.getAllByRole('button')).toHaveLength(2);
      expect(previous).toHaveTextContent('이전');
      expect(next).toHaveTextContent('다음');

      fireEvent.click(previous);
      await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 3 }));

      fireEvent.click(next);
      await waitFor(() => expect(handleChangePage).toHaveBeenLastCalledWith({ page: 5 }));
    });

    it('navigates by item value and respects disabled state with custom content', async () => {
      const { rerender } = render((
        <Pagination
          count={100}
          page={4}
          onChangePage={handleChangePage}
        >
          <PaginationItem value={4}>04</PaginationItem>
          <PaginationItem value={5}>05</PaginationItem>
          <PaginationItem value={6}>06</PaginationItem>
        </Pagination>
      ));

      expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(['04', '05', '06']);
      expect(screen.getByRole('button', { name: 'page 4' })).toHaveAttribute('aria-current', 'page');

      fireEvent.click(screen.getByRole('button', { name: 'page 6' }));
      await waitFor(() => expect(handleChangePage).toHaveBeenCalledWith({ page: 6 }));

      rerender((
        <Pagination
          count={100}
          page={4}
          disabled
          onChangePage={handleChangePage}
        >
          <PaginationPrevTrigger>이전</PaginationPrevTrigger>
          <PaginationItem value={4}>04</PaginationItem>
          <PaginationItem value={5}>05</PaginationItem>
          <PaginationItem value={6}>06</PaginationItem>
          <PaginationNextTrigger>다음</PaginationNextTrigger>
        </Pagination>
      ));

      const buttons = screen.getAllByRole('button');

      expect(buttons).toHaveLength(5);
      buttons.forEach((button) => {
        expect(button).toBeDisabled();
        fireEvent.click(button);
      });
      expect(handleChangePage).toHaveBeenCalledTimes(1);
    });
  });
});
