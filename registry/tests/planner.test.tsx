import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PlannerBlock from '../blocks/planner';
import { expectAccessible } from '../../test/a11y';

const schedule = () => screen.getByRole('region', { name: /December/ });

describe('PlannerBlock', () => {
  it('shows the calendar and today’s schedule', () => {
    render(<PlannerBlock />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Planner' })).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: 'Calendar' })).toBeInTheDocument();
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^8 December 2026, \w+(, today)?, selected/ })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: 'Tuesday 8 December' })).toBeInTheDocument();
    const tasks = within(schedule()).getByRole('list', { name: 'Tasks on Tuesday 8 December' });
    expect(within(tasks).getAllByRole('listitem')).toHaveLength(4);
    expect(within(tasks).getByRole('button', { name: /Order kitchen tiles/ })).toBeInTheDocument();
    expect(screen.getByText('It is 10:40 now.')).toBeInTheDocument();
  });

  it('changes the schedule when another day is chosen', async () => {
    const user = userEvent.setup();
    render(<PlannerBlock />);
    await user.click(screen.getByRole('button', { name: /^10 December 2026/ }));

    expect(screen.getByRole('heading', { level: 2, name: 'Thursday 10 December' })).toBeInTheDocument();
    const tasks = screen.getByRole('list', { name: 'Tasks on Thursday 10 December' });
    expect(within(tasks).getByRole('button', { name: /Fix the image grid on mobile/ })).toBeInTheDocument();
    expect(within(tasks).queryByRole('button', { name: /Order kitchen tiles/ })).not.toBeInTheDocument();
    expect(screen.queryByText('It is 10:40 now.')).not.toBeInTheDocument();
  });

  it('opens a task’s details and marks it done', async () => {
    const user = userEvent.setup();
    render(<PlannerBlock />);
    await user.click(screen.getByRole('button', { name: /Order kitchen tiles/ }));

    const details = await screen.findByRole('dialog', { name: 'Order kitchen tiles' });
    expect(within(details).getByText('Kitchen renovation')).toBeInTheDocument();
    expect(within(details).getByText(/9:00 – 10:30 · 1 h 30 min/)).toBeInTheDocument();

    await user.click(within(details).getByRole('button', { name: 'Mark as done' }));
    expect(within(details).getByRole('button', { name: 'Mark as not done' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Order kitchen tiles.*\(done\)/ })).toBeInTheDocument();
  });

  it('asks for a title before adding a task', async () => {
    const user = userEvent.setup();
    render(<PlannerBlock />);
    await user.click(screen.getByRole('button', { name: 'Add task' }));
    const dialog = await screen.findByRole('dialog', { name: 'Add a task' });

    await user.click(within(dialog).getByRole('button', { name: 'Add task' }));
    expect(await within(dialog).findByRole('alert')).toHaveTextContent('Give the task a title.');
    expect(within(dialog).getByRole('textbox', { name: 'Title' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('adds a task to the day from the dialog', async () => {
    const user = userEvent.setup();
    render(<PlannerBlock />);
    await user.click(screen.getByRole('button', { name: 'Add task' }));
    const dialog = await screen.findByRole('dialog', { name: 'Add a task' });

    expect(within(dialog).getByRole('combobox', { name: 'Project' })).toHaveTextContent('Kitchen renovation');
    expect(within(dialog).getByRole('button', { name: 'Date 8 Dec 2026' })).toBeInTheDocument();
    await user.type(within(dialog).getByRole('textbox', { name: 'Title' }), 'Book a plumber visit');
    await user.selectOptions(within(dialog).getByRole('combobox', { name: 'Time' }), '15:00');
    const estimate = within(dialog).getByRole('spinbutton', { name: 'Estimate' });
    await user.clear(estimate);
    await user.type(estimate, '30');
    await user.click(within(dialog).getByRole('button', { name: 'Add task' }));

    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Add a task' })).not.toBeInTheDocument());
    const tasks = screen.getByRole('list', { name: 'Tasks on Tuesday 8 December' });
    expect(within(tasks).getAllByRole('listitem')).toHaveLength(5);
    expect(within(tasks).getByRole('button', { name: /Book a plumber visit/ })).toBeInTheDocument();
    expect(screen.getByText('5 tasks, 4 h 45 min planned')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<PlannerBlock />);
    await expectAccessible(container);
  });

  it('has no accessibility violations with the dialog open', async () => {
    const user = userEvent.setup();
    render(<PlannerBlock />);
    await user.click(screen.getByRole('button', { name: 'Add task' }));
    await expectAccessible(await screen.findByRole('dialog', { name: 'Add a task' }));
  });
});
