import { render, screen, within } from '@testing-library/react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import TableDemo from '@/demos/table';
import { expectAccessible } from '../../test/a11y';

describe('Table', () => {
  it('renders a semantic table inside a scrolling panel', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Renew the domain</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const table = screen.getByRole('table');
    expect(table).toHaveAttribute('data-slot', 'table');
    const container = table.parentElement!;
    expect(container).toHaveAttribute('data-slot', 'table-container');
    expect(container.className).toContain('overflow-x-auto');
    expect(container.className).toContain('rounded-card');
    expect(screen.getByRole('columnheader', { name: 'Task' })).toHaveAttribute('data-slot', 'table-head');
    expect(screen.getByRole('cell', { name: 'Renew the domain' })).toHaveAttribute('data-slot', 'table-cell');
  });

  it('demo is named by its caption and has a header, body and footer', () => {
    render(<TableDemo />);
    const table = screen.getByRole('table', { name: 'Tasks due this week.' });
    const [head, body, foot] = within(table).getAllByRole('rowgroup');
    expect(head).toHaveAttribute('data-slot', 'table-header');
    expect(body).toHaveAttribute('data-slot', 'table-body');
    expect(foot).toHaveAttribute('data-slot', 'table-footer');
    expect(within(table).getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['Task', 'Project', 'Due', 'Status']);
    expect(within(body).getAllByRole('row')).toHaveLength(4);
    const row = screen.getByRole('row', { name: /Ship the mobile build/ });
    expect(within(row).getByText('To do')).toHaveAttribute('data-slot', 'badge');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<TableDemo />);
    await expectAccessible(container);
  });
});
