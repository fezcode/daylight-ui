import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import TooltipDemo from '@/demos/tooltip';
import { expectAccessible } from '../../test/a11y';

describe('Tooltip', () => {
  it('opens on keyboard focus and describes its trigger', async () => {
    render(<TooltipDemo />);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    await userEvent.tab();
    const trigger = screen.getByRole('button', { name: 'Add task' });
    expect(trigger).toHaveFocus();
    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('Add a task to Today');
    expect(trigger).toHaveAccessibleDescription('Add a task to Today');
  });

  it('closes with Escape and leaves focus on the trigger', async () => {
    render(<TooltipDemo />);
    await userEvent.tab();
    await screen.findByRole('tooltip');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Add task' })).toHaveFocus();
  });

  it('moves to the next trigger when focus moves', async () => {
    render(<TooltipDemo />);
    await userEvent.tab();
    await screen.findByRole('tooltip');
    await userEvent.tab();
    await waitFor(() => expect(screen.getByRole('tooltip')).toHaveTextContent('Snooze until tomorrow at 9:00'));
    expect(screen.getAllByRole('tooltip')).toHaveLength(1);
  });

  it('works on its own without a TooltipProvider', async () => {
    render(
      <Tooltip>
        <TooltipTrigger>Due today</TooltipTrigger>
        <TooltipContent>Water the plants before 18:00</TooltipContent>
      </Tooltip>,
    );
    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Water the plants before 18:00');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<TooltipDemo />);
    await expectAccessible(container);
  });

  it('open tooltip has no accessibility violations', async () => {
    render(<TooltipDemo />);
    await userEvent.tab();
    const tooltip = await screen.findByRole('tooltip');
    const content = tooltip.closest('[data-slot="tooltip-content"]') as HTMLElement;
    expect(content).toBeInTheDocument();
    await expectAccessible(content);
  });
});
