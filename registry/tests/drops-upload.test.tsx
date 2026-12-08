import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { toast } from '@/components/ui/toast';
import DropsUploadBlock from '../blocks/drops-upload';
import { expectAccessible } from '../../test/a11y';

const DROPS = [
  'site-photos-december.zip',
  'standup-recording.mp4',
  'kitchen-plan.pdf',
  'IMG_2048.heic',
  'notes-for-tuesday.txt',
];

/** The drop zone (the Flow surface) inside the "Put a file in" region. */
function dropZone() {
  return screen.getByRole('region', { name: 'Put a file in' }).querySelector('[data-slot="flow"]') as HTMLElement;
}

// The toast store lives outside React; close whatever a test left open.
afterEach(() => {
  act(() => {
    toast.dismiss();
  });
});

describe('DropsUploadBlock', () => {
  it('shows the header, storage, drop zone and current drops', () => {
    render(<DropsUploadBlock />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Put a file in' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Your drops' })).toBeInTheDocument();
    expect(screen.getByText('1.2 GB of 2 GB')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Storage' })).toHaveAttribute('aria-valuetext', '1.2 GB of 2 GB');
    for (const name of DROPS) expect(screen.getByText(name)).toBeInTheDocument();
    expect(screen.getByText('820 MB · Deletes itself in 52 min')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Choose files' })).toBeInTheDocument();
  });

  it('surges while a file is dragged over the zone', () => {
    render(<DropsUploadBlock />);
    const zone = dropZone();
    expect(zone).not.toHaveAttribute('data-surging');

    fireEvent.dragEnter(zone);
    expect(zone).toHaveAttribute('data-surging', 'true');
    expect(screen.getByText('Let go to drop it in.')).toBeInTheDocument();

    // Moving onto a child fires another dragenter before the dragleave.
    fireEvent.dragEnter(screen.getByRole('heading', { level: 1, name: 'Put a file in' }));
    fireEvent.dragLeave(zone);
    expect(zone).toHaveAttribute('data-surging', 'true');

    fireEvent.dragLeave(zone);
    expect(zone).not.toHaveAttribute('data-surging');
  });

  it('adds files chosen with the file input to the uploading list, then to the drops', async () => {
    const user = userEvent.setup();
    render(<DropsUploadBlock />);
    const input = screen.getByLabelText('Files to drop') as HTMLInputElement;
    expect(input).toHaveAttribute('type', 'file');

    await user.upload(input, [
      new File(['receipt'], 'receipt-scan.png', { type: 'image/png' }),
      new File(['draft'], 'draft-contract.pdf', { type: 'application/pdf' }),
    ]);

    const uploading = screen.getByRole('region', { name: 'Uploading' });
    expect(within(uploading).getByText('receipt-scan.png')).toBeInTheDocument();
    expect(within(uploading).getByRole('progressbar', { name: 'Uploading receipt-scan.png' })).toBeInTheDocument();

    await user.click(within(uploading).getByRole('button', { name: 'Cancel draft-contract.pdf' }));
    expect(screen.queryByText('draft-contract.pdf')).not.toBeInTheDocument();

    const drops = screen.getByRole('region', { name: 'Your drops' });
    await waitFor(() => expect(within(drops).getByText('receipt-scan.png')).toBeInTheDocument(), { timeout: 3000 });
    expect(screen.queryByRole('region', { name: 'Uploading' })).not.toBeInTheDocument();
    expect(within(drops).getByText(/Deletes itself in 1 hour/)).toBeInTheDocument();
  });

  it('copies a link and says so', async () => {
    const user = userEvent.setup();
    render(<DropsUploadBlock />);
    await user.click(screen.getByRole('button', { name: 'Copy link to kitchen-plan.pdf' }));
    expect(await screen.findByText('Link copied')).toBeInTheDocument();
  });

  it('deletes drops from their menu and shows the empty state when none are left', async () => {
    const user = userEvent.setup();
    render(<DropsUploadBlock />);

    for (const name of DROPS) {
      const trigger = screen.getByRole('button', { name: `More actions for ${name}` });
      act(() => trigger.focus());
      await user.keyboard('{Enter}');
      await user.click(await screen.findByRole('menuitem', { name: 'Delete' }));
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
      expect(screen.queryByText(name)).not.toBeInTheDocument();
    }

    expect(await screen.findAllByText('Deleted')).not.toHaveLength(0);
    expect(screen.getByRole('heading', { name: 'No drops right now' })).toBeInTheDocument();
    expect(screen.getByText('0 B of 2 GB')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<DropsUploadBlock />);
    await expectAccessible(container);
  });
});
