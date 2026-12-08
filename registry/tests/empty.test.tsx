import { render, screen } from '@testing-library/react';

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import EmptyDemo from '@/demos/empty';
import { expectAccessible } from '../../test/a11y';

describe('Empty', () => {
  it('renders a heading, description, icon and actions', () => {
    const { container } = render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <svg data-testid="icon" aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>Nothing due today</EmptyTitle>
          <EmptyDescription>Tasks due today show up here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <button type="button">See upcoming</button>
        </EmptyContent>
      </Empty>,
    );
    const title = screen.getByRole('heading', { level: 3, name: 'Nothing due today' });
    expect(title).toHaveAttribute('data-slot', 'empty-title');
    expect(title.className).toContain('font-display');
    expect(screen.getByText('Tasks due today show up here.')).toHaveAttribute('data-slot', 'empty-description');
    const media = container.querySelector('[data-slot="empty-media"]');
    expect(media).toHaveAttribute('data-variant', 'icon');
    expect(media?.className).toContain('rounded-full');
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'See upcoming' }).parentElement).toHaveAttribute(
      'data-slot',
      'empty-content',
    );
  });

  it('draws abstract shapes hidden from assistive technology', () => {
    const { container } = render(<EmptyMedia variant="shapes" />);
    const media = container.querySelector('[data-slot="empty-media"]');
    expect(media).toHaveAttribute('data-variant', 'shapes');
    expect(media).toHaveAttribute('aria-hidden', 'true');
    expect(media?.querySelectorAll('circle, rect').length).toBeGreaterThan(3);
  });

  it('lets the title use another heading level', () => {
    render(
      <EmptyTitle asChild>
        <h2>No drops yet</h2>
      </EmptyTitle>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'No drops yet' })).toHaveAttribute(
      'data-slot',
      'empty-title',
    );
  });

  it('demo shows both empty states with their actions', () => {
    render(<EmptyDemo />);
    expect(screen.getByRole('heading', { name: 'No drops yet' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nothing due today' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Upload a file' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'See upcoming' })).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<EmptyDemo />);
    await expectAccessible(container);
  });
});
