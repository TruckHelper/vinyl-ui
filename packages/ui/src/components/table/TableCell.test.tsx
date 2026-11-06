import { fireEvent, render, screen } from '@testing-library/react';

import { Table, TableBody, TableCell, TableRow } from '../../table';

const context = describe;

describe('TableCell', () => {
  context('with merged rows and columns', () => {
    it('preserves row and column spans', () => {
      render((
        <Table>
          <TableBody>
            <TableRow>
              <TableCell rowSpan={2}>Group</TableCell>
              <TableCell>First</TableCell>
              <TableCell>Second</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={2}>Total</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ));

      expect(screen.getByRole('cell', { name: 'Group' })).toHaveAttribute('rowspan', '2');
      expect(screen.getByRole('cell', { name: 'Total' })).toHaveAttribute('colspan', '2');
    });
  });

  context('with interactive children', () => {
    it('preserves link destination and button action', () => {
      const handleEdit = jest.fn();

      render((
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                <a href="/detail">View details</a>
                <button
                  type="button"
                  onClick={handleEdit}
                >
                  Edit
                </button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ));

      expect(screen.getByRole('link', { name: 'View details' })).toHaveAttribute('href', '/detail');

      fireEvent.click(screen.getByRole('button', { name: 'Edit' }));

      expect(handleEdit).toHaveBeenCalledTimes(1);
    });
  });
});
