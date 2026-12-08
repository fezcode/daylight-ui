import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import DashboardBlock from '../blocks/dashboard';
import { expectAccessible } from '../../test/a11y';

describe('Dashboard block', () => {
  beforeEach(() => window.localStorage.clear());

  it('renders the shell landmarks and the page heading', () => {
    render(<DashboardBlock />);
    expect(screen.getByRole('complementary', { name: 'Urban Tasks' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Overview' })).toBeInTheDocument();
  });

  it('marks the current page and lists the projects in the sidebar', () => {
    render(<DashboardBlock />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page');
    for (const name of ['Tasks', 'Projects', 'Calendar', 'Reports', 'Website relaunch', 'Mobile app', 'Q1 planning', 'Hiring']) {
      expect(within(nav).getByRole('link', { name: new RegExp(`^${name}`) })).toBeInTheDocument();
    }
  });

  it('shows the stat tiles, both charts, the task table and recent activity', () => {
    render(<DashboardBlock />);
    for (const label of ['Tasks done this week', 'Overdue', 'Focus hours', 'Burndown']) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByRole('figure', { name: 'Tasks done per week' })).toBeInTheDocument();
    expect(screen.getByRole('figure', { name: 'Open tasks by project' })).toBeInTheDocument();
    expect(screen.getByRole('table', { name: 'Tasks' })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Search tasks' })).toBeInTheDocument();
    const activity = screen.getByRole('list', { name: 'Recent activity' });
    expect(within(activity).getAllByRole('listitem')).toHaveLength(4);
  });

  it('collapses and expands the sidebar from its trigger', async () => {
    render(<DashboardBlock />);
    const trigger = screen.getByRole('button', { name: 'Toggle sidebar' });
    const sidebar = screen.getByRole('complementary', { name: 'Urban Tasks' });
    expect(sidebar).toHaveAttribute('data-state', 'expanded');

    await userEvent.click(trigger);
    expect(sidebar).toHaveAttribute('data-state', 'collapsed');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    expect(sidebar).toHaveAttribute('data-state', 'expanded');
  });

  it('opens the command dialog with Ctrl+K and closes it with Escape', async () => {
    render(<DashboardBlock />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await userEvent.keyboard('{Control>}k{/Control}');
    const dialog = await screen.findByRole('dialog', { name: 'Search Urban Tasks' });
    expect(within(dialog).getByRole('option', { name: /Calendar/ })).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('opens the command dialog from the search button', async () => {
    render(<DashboardBlock />);
    await userEvent.click(screen.getByRole('button', { name: /^Search/ }));
    expect(await screen.findByRole('dialog', { name: 'Search Urban Tasks' })).toBeInTheDocument();
  });

  it('shows notifications in a popover and marks them read', async () => {
    render(<DashboardBlock />);
    await userEvent.click(screen.getByRole('button', { name: 'Notifications, 3 unread' }));
    const popover = await screen.findByRole('dialog', { name: 'Notifications' });
    expect(within(popover).getAllByRole('listitem')).toHaveLength(3);

    await userEvent.click(within(popover).getByRole('button', { name: 'Mark all as read' }));
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<DashboardBlock />);
    await expectAccessible(container);
  });
});
