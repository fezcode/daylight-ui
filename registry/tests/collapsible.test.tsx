import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import CollapsibleDemo from '@/demos/collapsible';
import { expectAccessible } from '../../test/a11y';

describe('Collapsible', () => {
  it('opens and closes its content from the trigger', async () => {
    render(<CollapsibleDemo />);
    const trigger = screen.getByRole('button', { name: 'People with access' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Ayşe Demir')).not.toBeInTheDocument();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const person = screen.getByText('Ayşe Demir');
    const content = person.closest('[data-slot="collapsible-content"]') as HTMLElement;
    expect(content).toHaveAttribute('data-state', 'open');
    expect(trigger).toHaveAttribute('aria-controls', content.id);

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Ayşe Demir')).not.toBeInTheDocument();
  });

  it('toggles from the keyboard', async () => {
    render(<CollapsibleDemo />);
    await userEvent.tab();
    const trigger = screen.getByRole('button', { name: 'People with access' });
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard(' ');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('can start open and puts className inside the clipping row', () => {
    render(
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent className="pt-3">Uploaded from the work laptop.</CollapsibleContent>
      </Collapsible>,
    );
    expect(screen.getByRole('button', { name: 'Details' })).toHaveAttribute('aria-expanded', 'true');
    const inner = screen.getByText('Uploaded from the work laptop.');
    expect(inner).toHaveAttribute('data-slot', 'collapsible-content-inner');
    expect(inner).toHaveClass('pt-3');
    expect(inner.closest('[data-slot="collapsible-content"]')).toHaveClass('grid');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<CollapsibleDemo />);
    await expectAccessible(container);
  });

  it('open demo has no accessibility violations', async () => {
    const { container } = render(<CollapsibleDemo />);
    await userEvent.click(screen.getByRole('button', { name: 'People with access' }));
    await expectAccessible(container);
  });
});
