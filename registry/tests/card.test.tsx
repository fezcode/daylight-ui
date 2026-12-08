import { render, screen } from '@testing-library/react';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CardDemo from '@/demos/card';
import { expectAccessible } from '../../test/a11y';

describe('Card', () => {
  it('renders every part with its slot and a heading title', () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Renew the domain</CardTitle>
          <CardDescription>Due Monday</CardDescription>
          <CardAction>Today</CardAction>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );
    for (const slot of ['card', 'card-header', 'card-title', 'card-description', 'card-action', 'card-content', 'card-footer']) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
    }
    const title = screen.getByRole('heading', { level: 3, name: 'Renew the domain' });
    expect(title).toHaveAttribute('data-slot', 'card-title');
    expect(container.querySelector('[data-slot="card"]')!.className).toContain('rounded-card');
  });

  it('lets the title use another heading level', () => {
    render(
      <CardTitle asChild>
        <h2>Sprint 14</h2>
      </CardTitle>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Sprint 14' })).toHaveAttribute('data-slot', 'card-title');
  });

  it('becomes a lifting link with asChild and interactive', () => {
    render(
      <Card asChild interactive>
        <a href="/drops/1">
          <CardHeader>
            <CardTitle>IMG_4471.HEIC</CardTitle>
          </CardHeader>
        </a>
      </Card>,
    );
    const link = screen.getByRole('link', { name: 'IMG_4471.HEIC' });
    expect(link).toHaveAttribute('data-slot', 'card');
    expect(link.className).toContain('hover:-translate-y-1');
  });

  it('does not lift unless interactive', () => {
    const { container } = render(<Card>Plain</Card>);
    expect(container.querySelector('[data-slot="card"]')!.className).not.toContain('hover:-translate-y-1');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<CardDemo />);
    await expectAccessible(container);
  });
});
