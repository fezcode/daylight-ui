import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TabsDemo from '@/demos/tabs';
import { expectAccessible } from '../../test/a11y';

describe('Tabs', () => {
  it('shows the panel of the selected tab and switches on click', async () => {
    render(<TabsDemo />);
    expect(screen.getByRole('tablist', { name: 'Tasks' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Today' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Today' })).toHaveTextContent('Water the plants');

    await userEvent.click(screen.getByRole('tab', { name: 'Upcoming' }));
    expect(screen.getByRole('tab', { name: 'Upcoming' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Today' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tabpanel', { name: 'Upcoming' })).toHaveTextContent('Renew the passport');
    expect(screen.queryByRole('tabpanel', { name: 'Today' })).not.toBeInTheDocument();
  });

  it('moves and activates with the arrow keys, wrapping at the ends', async () => {
    render(<TabsDemo />);
    const today = screen.getByRole('tab', { name: 'Today' });
    const upcoming = screen.getByRole('tab', { name: 'Upcoming' });
    const done = screen.getByRole('tab', { name: 'Done' });

    await userEvent.tab();
    expect(today).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(upcoming).toHaveFocus());
    expect(upcoming).toHaveAttribute('aria-selected', 'true');

    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await waitFor(() => expect(done).toHaveFocus());
    expect(done).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Done' })).toHaveTextContent('Pick up the parcel');

    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(today).toHaveFocus());
    expect(today).toHaveAttribute('aria-selected', 'true');
  });

  it('activates with Enter and Space in manual mode', async () => {
    render(
      <Tabs defaultValue="received" activationMode="manual">
        <TabsList aria-label="Drops">
          <TabsTrigger value="received">Received</TabsTrigger>
          <TabsTrigger value="sent">Sent</TabsTrigger>
        </TabsList>
        <TabsContent value="received">Two files from your phone</TabsContent>
        <TabsContent value="sent">Nothing sent yet</TabsContent>
      </Tabs>,
    );
    const received = screen.getByRole('tab', { name: 'Received' });
    const sent = screen.getByRole('tab', { name: 'Sent' });

    await userEvent.tab();
    expect(received).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(sent).toHaveFocus());
    expect(sent).toHaveAttribute('aria-selected', 'false');

    await userEvent.keyboard('{Enter}');
    expect(sent).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Sent' })).toHaveTextContent('Nothing sent yet');

    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(received).toHaveFocus());
    await userEvent.keyboard(' ');
    expect(received).toHaveAttribute('aria-selected', 'true');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<TabsDemo />);
    await expectAccessible(container);
  });
});
