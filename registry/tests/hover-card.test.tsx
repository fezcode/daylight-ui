import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import HoverCardDemo from '@/demos/hover-card';
import { expectAccessible } from '../../test/a11y';

const bio = /Photographs the studio/;

describe('HoverCard', () => {
  it('stays closed until the trigger is hovered or focused', () => {
    render(<HoverCardDemo />);
    expect(screen.getByRole('link', { name: '@mira' })).toHaveAttribute('data-state', 'closed');
    expect(screen.queryByText(bio)).not.toBeInTheDocument();
  });

  it('opens on keyboard focus and closes on blur', async () => {
    render(<HoverCardDemo />);
    await userEvent.tab();
    const link = screen.getByRole('link', { name: '@mira' });
    expect(link).toHaveFocus();
    expect(await screen.findByText(bio)).toBeInTheDocument();
    expect(link).toHaveAttribute('data-state', 'open');
    expect(screen.getByRole('img', { name: 'Mira Aydın' })).toHaveTextContent('MA');

    await userEvent.tab();
    await waitFor(() => expect(screen.queryByText(bio)).not.toBeInTheDocument());
  });

  it('opens on hover and closes when the pointer leaves', async () => {
    render(<HoverCardDemo />);
    const link = screen.getByRole('link', { name: '@mira' });
    await userEvent.hover(link);
    expect(await screen.findByText(bio)).toBeInTheDocument();
    await userEvent.unhover(link);
    await waitFor(() => expect(screen.queryByText(bio)).not.toBeInTheDocument());
  });

  it('waits for its open delay before showing', async () => {
    render(
      <HoverCard openDelay={400}>
        <HoverCardTrigger href="#drops">Drops</HoverCardTrigger>
        <HoverCardContent>Send files between your devices.</HoverCardContent>
      </HoverCard>,
    );
    await userEvent.hover(screen.getByRole('link', { name: 'Drops' }));
    expect(screen.queryByText('Send files between your devices.')).not.toBeInTheDocument();
    const content = await screen.findByText('Send files between your devices.');
    expect(content).toHaveAttribute('data-slot', 'hover-card-content');
    expect(content.className).toContain('rounded-card');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<HoverCardDemo />);
    await expectAccessible(container);
  });

  it('open card has no accessibility violations', async () => {
    render(<HoverCardDemo />);
    await userEvent.tab();
    const text = await screen.findByText(bio);
    const content = text.closest('[data-slot="hover-card-content"]') as HTMLElement;
    expect(content).toBeInTheDocument();
    await expectAccessible(content);
  });
});
