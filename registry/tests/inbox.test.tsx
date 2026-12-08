import { render, screen, waitFor, within, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import InboxBlock from '../blocks/inbox';
import { expectAccessible } from '../../test/a11y';

// jsdom has no layout, and the resizable panels wait for a real size before
// they lay out. Give every element one, as a browser would.
function giveElementsASize() {
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(1200);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(800);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 1200,
    bottom: 800,
    width: 1200,
    height: 800,
    toJSON: () => ({}),
  } as DOMRect);
}

function phoneWidth() {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList,
  );
}

// Every element shares one mocked box, so the panels' handle hit-test would claim
// any click; focus fields directly and type from the keyboard instead.
async function typeInto(el: HTMLElement, text: string) {
  act(() => el.focus());
  await userEvent.keyboard(text);
}

function messageItems() {
  return within(screen.getByRole('list', { name: 'Messages' })).getAllByRole('listitem');
}

describe('Inbox block', () => {
  beforeEach(() => giveElementsASize());
  afterEach(() => vi.restoreAllMocks());

  it('renders the landmarks, three panes and their resize handles', () => {
    render(<InboxBlock />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Drops messages' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Folders' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Inbox' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Photos from the site visit' })).toBeInTheDocument();
    expect(screen.getByRole('separator', { name: 'Resize folders' })).toBeInTheDocument();
    expect(screen.getByRole('separator', { name: 'Resize message list' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Message actions' })).toBeInTheDocument();
  });

  it('lists the folders with counts', () => {
    render(<InboxBlock />);
    const nav = screen.getByRole('navigation', { name: 'Folders' });
    expect(within(nav).getByRole('button', { name: 'Inbox 3 unread' })).toHaveAttribute('aria-current', 'true');
    expect(within(nav).getByRole('button', { name: 'Starred 2 messages' })).toBeInTheDocument();
    expect(within(nav).getByRole('button', { name: 'Sent 1 message' })).toBeInTheDocument();
    expect(within(nav).getByRole('button', { name: 'Archive 1 message' })).toBeInTheDocument();
  });

  it('shows the selected message in the reading pane and marks it read', async () => {
    render(<InboxBlock />);
    const item = screen.getByRole('button', { name: /Interview notes for Thursday/ });
    expect(item).toHaveAccessibleName(/^Unread/);

    await userEvent.click(item);
    expect(screen.getByRole('heading', { level: 2, name: 'Interview notes for Thursday' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Photos from the site visit' })).not.toBeInTheDocument();
    expect(item).toHaveAttribute('aria-current', 'true');
    expect(item).not.toHaveAccessibleName(/^Unread/);
    const nav = screen.getByRole('navigation', { name: 'Folders' });
    expect(within(nav).getByRole('button', { name: 'Inbox 2 unread' })).toBeInTheDocument();
  });

  it('narrows the list to unread messages', async () => {
    render(<InboxBlock />);
    expect(messageItems()).toHaveLength(6);
    await userEvent.click(screen.getByRole('radio', { name: 'Unread' }));
    expect(messageItems()).toHaveLength(3);
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));
    expect(messageItems()).toHaveLength(6);
  });

  it('searches the list and switches folders', async () => {
    render(<InboxBlock />);
    await typeInto(screen.getByRole('searchbox', { name: 'Search messages' }), 'invoice');
    expect(messageItems()).toHaveLength(1);
    expect(messageItems()[0]).toHaveTextContent('Invoice for November');

    await userEvent.clear(screen.getByRole('searchbox', { name: 'Search messages' }));
    const nav = screen.getByRole('navigation', { name: 'Folders' });
    await userEvent.click(within(nav).getByRole('button', { name: /^Archive/ }));
    expect(screen.getByRole('heading', { level: 2, name: 'Archive' })).toBeInTheDocument();
    expect(messageItems()).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 2, name: 'Moving the studio day to Friday' })).toBeInTheDocument();
  });

  it('sends a reply from the reading pane', async () => {
    render(<InboxBlock />);
    const send = screen.getByRole('button', { name: 'Send' });
    expect(send).toBeDisabled();
    await typeInto(screen.getByRole('textbox', { name: 'Reply to Selin Kaya' }), 'Thanks, saved them all.');
    await userEvent.click(send);
    expect(screen.getByRole('status')).toHaveTextContent('Reply sent to Selin Kaya.');
    expect(screen.getByRole('textbox', { name: 'Reply to Selin Kaya' })).toHaveValue('');
  });

  it('shows one pane at a time with back buttons on phones', async () => {
    phoneWidth();
    render(<InboxBlock />);
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Inbox' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Folders' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /Beta build is ready for testing/ }));
    expect(screen.getByRole('heading', { level: 2, name: 'Beta build is ready for testing' })).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Inbox' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Inbox' }));
    expect(screen.getByRole('region', { name: 'Inbox' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Folders' }));
    expect(screen.getByRole('navigation', { name: 'Folders' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<InboxBlock />);
    await waitFor(() => {
      for (const handle of screen.getAllByRole('separator')) expect(handle).toHaveAttribute('aria-valuenow');
    });
    await expectAccessible(container);
  });
});
