import { fireEvent, render, screen } from '@testing-library/react';

import { styled } from 'styled-system/jsx/factory';

import { Table, TableHeader, TableHeaderCell, TableRow } from '../../table';

const context = describe;

describe('TableHeaderCell', () => {
  context('without sort', () => {
    it('renders static column header', () => {
      render((
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell colSpan={2}>Details</TableHeaderCell>
            </TableRow>
          </TableHeader>
        </Table>
      ));

      const header = screen.getByRole('columnheader', { name: 'Details' });

      expect(header).toHaveAttribute('scope', 'col');
      expect(header).toHaveAttribute('colspan', '2');
      expect(header).not.toHaveAttribute('aria-sort');
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  context('with unsorted styled column', () => {
    it('requests ascending sort', () => {
      const DateHeader = styled(TableHeaderCell, {
        base: { textAlign: 'left' },
      });
      const handleChangeSort = jest.fn();

      render((
        <Table columnWidthRatios={[1]}>
          <TableHeader>
            <TableRow>
              <DateHeader
                name="createdAt"
                sort="none"
                onChangeSort={handleChangeSort}
              >
                Date
              </DateHeader>
            </TableRow>
          </TableHeader>
        </Table>
      ));

      fireEvent.click(screen.getByRole('button', { name: 'Sort by createdAt' }));

      expect(handleChangeSort).toHaveBeenCalledTimes(1);
      expect(handleChangeSort).toHaveBeenCalledWith({ name: 'createdAt', value: 'asc' });
    });
  });

  context('with ascending sort', () => {
    it('requests descending sort', () => {
      const handleChangeSort = jest.fn();

      render((
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell
                name="createdAt"
                sort="asc"
                onChangeSort={handleChangeSort}
              >
                Date
              </TableHeaderCell>
            </TableRow>
          </TableHeader>
        </Table>
      ));

      fireEvent.click(screen.getByRole('button', { name: 'Sort by createdAt' }));

      expect(handleChangeSort).toHaveBeenCalledTimes(1);
      expect(handleChangeSort).toHaveBeenCalledWith({ name: 'createdAt', value: 'desc' });
    });
  });

  context('with descending sort', () => {
    it('requests sort removal', () => {
      const handleChangeSort = jest.fn();

      render((
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell
                name="createdAt"
                sort="desc"
                onChangeSort={handleChangeSort}
              >
                Date
              </TableHeaderCell>
            </TableRow>
          </TableHeader>
        </Table>
      ));

      fireEvent.click(screen.getByRole('button', { name: 'Sort by createdAt' }));

      expect(handleChangeSort).toHaveBeenCalledTimes(1);
      expect(handleChangeSort).toHaveBeenCalledWith({ name: 'createdAt', value: 'none' });
    });
  });

  context('with date sorted in ascending order', () => {
    it('announces only active sort and waits for updated props', () => {
      const handleChangeSort = jest.fn();

      render((
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell
                name="name"
                sort="none"
                onChangeSort={handleChangeSort}
              >
                Name
              </TableHeaderCell>
              <TableHeaderCell
                name="date"
                sort="asc"
                onChangeSort={handleChangeSort}
              >
                Date
              </TableHeaderCell>
            </TableRow>
          </TableHeader>
        </Table>
      ));

      const button = screen.getByRole('button', { name: 'Sort by name' });

      expect(button).toHaveAttribute('type', 'button');
      button.focus();
      expect(button).toHaveFocus();
      fireEvent.click(button);

      expect(handleChangeSort).toHaveBeenCalledWith({ name: 'name', value: 'asc' });
      expect(screen.getByRole('columnheader', { name: /^Name/ })).not.toHaveAttribute('aria-sort');
      expect(screen.getByRole('columnheader', { name: /^Date/ })).toHaveAttribute('aria-sort', 'ascending');
    });
  });

  context('with date sorted in descending order', () => {
    it('announces only active sort and waits for updated props', () => {
      const handleChangeSort = jest.fn();

      render((
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell
                name="name"
                sort="none"
                onChangeSort={handleChangeSort}
              >
                Name
              </TableHeaderCell>
              <TableHeaderCell
                name="date"
                sort="desc"
                onChangeSort={handleChangeSort}
              >
                Date
              </TableHeaderCell>
            </TableRow>
          </TableHeader>
        </Table>
      ));

      const button = screen.getByRole('button', { name: 'Sort by name' });

      expect(button).toHaveAttribute('type', 'button');
      button.focus();
      expect(button).toHaveFocus();
      fireEvent.click(button);

      expect(handleChangeSort).toHaveBeenCalledWith({ name: 'name', value: 'asc' });
      expect(screen.getByRole('columnheader', { name: /^Name/ })).not.toHaveAttribute('aria-sort');
      expect(screen.getByRole('columnheader', { name: /^Date/ })).toHaveAttribute('aria-sort', 'descending');
    });
  });
});
