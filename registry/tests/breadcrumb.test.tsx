import { render, screen, within } from '@testing-library/react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import BreadcrumbDemo from '@/demos/breadcrumb';
import { expectAccessible } from '../../test/a11y';

describe('Breadcrumb', () => {
  it('is a navigation landmark named Breadcrumb with an ordered list of steps', () => {
    render(<BreadcrumbDemo />);
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    const list = within(nav).getByRole('list');
    expect(list.tagName).toBe('OL');
    // Separators are hidden from assistive technology, so only the four steps count.
    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
  });

  it('links the steps above and marks the current page', () => {
    render(<BreadcrumbDemo />);
    expect(screen.getByRole('link', { name: 'Drops' })).toHaveAttribute('href', '#drops');
    const slotted = screen.getByRole('link', { name: 'Work laptop' });
    expect(slotted).toHaveAttribute('href', '#work-laptop');
    expect(slotted).toHaveAttribute('data-slot', 'breadcrumb-link');
    const page = screen.getByText('Site photos.zip');
    expect(page).toHaveAttribute('aria-current', 'page');
    expect(page.tagName).toBe('SPAN');
  });

  it('names the ellipsis and hides the separators', () => {
    const { container } = render(<BreadcrumbDemo />);
    expect(screen.getByText('More')).toHaveClass('sr-only');
    const separators = container.querySelectorAll('[data-slot="breadcrumb-separator"]');
    expect(separators).toHaveLength(3);
    separators.forEach((separator) => expect(separator).toHaveAttribute('aria-hidden', 'true'));
  });

  it('takes a custom separator', () => {
    const { container } = render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#tasks">Tasks</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Today</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(container.querySelector('[data-slot="breadcrumb-separator"]')).toHaveTextContent('/');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<BreadcrumbDemo />);
    await expectAccessible(container);
  });
});
