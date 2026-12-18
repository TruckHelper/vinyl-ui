import { render, screen } from '@testing-library/react';

import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from '../../table';

const context = describe;

describe('Table', () => {
  it('renders named table, column headers and data rows', () => {
    render((
      <Table aria-label="Members">
        <TableHeader>
          <TableRow>
            <TableHeaderCell>이름</TableHeaderCell>
            <TableHeaderCell>상태</TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>홍길동</TableCell>
            <TableCell>진행중</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>김철수</TableCell>
            <TableCell>완료</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ));

    expect(screen.getByRole('table', { name: 'Members' })).toBeInTheDocument();
    expect(screen.getByRole('table').querySelector('colgroup')).toBeNull();
    expect(screen.getAllByRole('rowgroup')).toHaveLength(2);
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(screen.getByRole('cell', { name: '김철수' })).toBeInTheDocument();
  });

  context('with merged headers', () => {
    it('assigns widths to individual columns in body order', () => {
      render((
        <Table columnWidthRatios={[2, 5, 3]}>
          <TableHeader>
            <TableRow>
              <TableHeaderCell colSpan={2}>Details</TableHeaderCell>
              <TableHeaderCell rowSpan={2}>Quantity</TableHeaderCell>
            </TableRow>
            <TableRow>
              <TableHeaderCell>Category</TableHeaderCell>
              <TableHeaderCell>Item</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Stationery</TableCell>
              <TableCell>Pencil</TableCell>
              <TableCell>3</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ));

      const table = screen.getByRole('table');
      const columns = table.querySelectorAll('colgroup > col');

      expect(table.firstElementChild).toBe(table.querySelector('colgroup'));
      expect(columns).toHaveLength(3);
      expect(columns[0]).toHaveAttribute('data-column-width', '20%');
      expect(columns[1]).toHaveAttribute('data-column-width', '50%');
      expect(columns[2]).toHaveAttribute('data-column-width', '30%');
      expect(screen.getByRole('columnheader', { name: 'Details' })).toHaveAttribute('colspan', '2');
      expect(screen.getByRole('columnheader', { name: 'Quantity' })).toHaveAttribute('rowspan', '2');
    });
  });

  context('when column ratios change', () => {
    it('recalculates widths for remaining columns', () => {
      const { rerender } = render((
        <Table columnWidthRatios={[2, 5, 3]}>
          <TableBody>
            <TableRow>
              <TableCell>1</TableCell>
              <TableCell>Kim</TableCell>
              <TableCell>Active</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ));

      rerender((
        <Table columnWidthRatios={[0.5, 1.5]}>
          <TableBody>
            <TableRow>
              <TableCell>1</TableCell>
              <TableCell>Kim</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ));

      const columns = screen.getByRole('table').querySelectorAll('col');

      expect(columns).toHaveLength(2);
      expect(columns[0]).toHaveAttribute('data-column-width', '25%');
      expect(columns[1]).toHaveAttribute('data-column-width', '75%');
    });

    it('restores automatic sizing after clearing ratios', () => {
      const { rerender } = render(<Table columnWidthRatios={[1, 1]} />);

      expect(screen.getByRole('table').querySelectorAll('col')).toHaveLength(2);

      rerender(<Table columnWidthRatios={[]} />);

      expect(screen.getByRole('table').querySelector('colgroup')).toBeNull();
    });
  });

  context('with invalid ratios', () => {
    it('replaces each invalid weight with one', () => {
      render(<Table columnWidthRatios={[0, -1, NaN, Infinity, 6]} />);

      const columns = screen.getByRole('table').querySelectorAll('col');

      expect(Array.from(columns, (column) => column.getAttribute('data-column-width')))
        .toEqual(['10%', '10%', '10%', '10%', '60%']);
    });
  });

  context('with aria-labelledby', () => {
    it('uses referenced heading as table name', () => {
      render((
        <>
          <h2 id="table-title">Payments</h2>
          <Table aria-labelledby="table-title">
            <TableBody>
              <TableRow>
                <TableCell>홍길동</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </>
      ));

      expect(screen.getByRole('table', { name: 'Payments' })).toBeInTheDocument();
    });
  });
});
