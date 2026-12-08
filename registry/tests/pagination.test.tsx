import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import PaginationDemo from '@/demos/pagination';
import { expectAccessible } from '../../test/a11y';

describe('Pagination', () => {
  it('is a named navigation landmark with a list of links', () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="?page=1" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="?page=1">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="?page=2" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="?page=3" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    const nav = screen.getByRole('navigation', { name: 'Pagination' });
    expect(nav).toHaveAttribute('data-slot', 'pagination');
    const list = within(nav).getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(5);

    const current = screen.getByRole('link', { name: '2' });
    expect(current.tagName).toBe('A');
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveAttribute('data-active', 'true');
    expect(current.className).toContain('bg-ink');
    expect(screen.getByRole('link', { name: '1' })).not.toHaveAttribute('aria-current');

    expect(screen.getByRole('link', { name: 'Go to previous page' })).toHaveAttribute('href', '?page=1');
    expect(screen.getByRole('link', { name: 'Go to next page' })).toHaveAttribute('data-slot', 'pagination-next');
    expect(screen.getByText('More pages')).toHaveClass('sr-only');
  });

  it('renders the child element with asChild', () => {
    render(
      <PaginationLink asChild isActive>
        <a href="/drops/history/3">3</a>
      </PaginationLink>,
    );
    const link = screen.getByRole('link', { name: '3' });
    expect(link).toHaveAttribute('href', '/drops/history/3');
    expect(link).toHaveAttribute('data-slot', 'pagination-link');
    expect(link).toHaveAttribute('aria-current', 'page');
  });

  it('marks a disabled step and takes it out of the tab order', () => {
    render(<PaginationPrevious href="#" disabled />);
    const link = screen.getByRole('link', { name: 'Go to previous page' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('tabindex', '-1');
  });

  it('demo moves the current page', async () => {
    render(<PaginationDemo />);
    expect(screen.getByRole('link', { name: 'Page 4' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getAllByText('More pages')).toHaveLength(2);

    await userEvent.click(screen.getByRole('link', { name: 'Page 5' }));
    expect(screen.getByRole('link', { name: 'Page 5' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Page 4' })).not.toHaveAttribute('aria-current');
    expect(screen.getByText('Drops history, page 5 of 12')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Go to previous page' }));
    expect(screen.getByRole('link', { name: 'Page 4' })).toHaveAttribute('aria-current', 'page');

    await userEvent.click(screen.getByRole('link', { name: 'Page 1' }));
    expect(screen.getByRole('link', { name: 'Go to previous page' })).toHaveAttribute('aria-disabled', 'true');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<PaginationDemo />);
    await expectAccessible(container);
  });
});
