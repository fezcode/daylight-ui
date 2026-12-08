import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import SidebarDemo from '@/demos/sidebar';
import { expectAccessible } from '../../test/a11y';

const KEY = 'daybranch-demo-sidebar';

describe('Sidebar', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('collapses to the icon rail from its trigger and says so with aria-expanded', async () => {
    render(<SidebarDemo />);
    const trigger = screen.getByRole('button', { name: 'Toggle sidebar' });
    const sidebar = screen.getByRole('complementary', { name: 'Daybranch' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls', sidebar.id);
    expect(sidebar).toHaveAttribute('data-state', 'expanded');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(sidebar).toHaveAttribute('data-state', 'collapsed');
    expect(window.localStorage.getItem(KEY)).toBe('collapsed');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(sidebar).toHaveAttribute('data-state', 'expanded');
    expect(window.localStorage.getItem(KEY)).toBe('expanded');
  });

  it('toggles with Ctrl+B', async () => {
    render(<SidebarDemo />);
    const trigger = screen.getByRole('button', { name: 'Toggle sidebar' });
    await userEvent.keyboard('{Control>}b{/Control}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{Control>}b{/Control}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('marks the current page with aria-current', () => {
    render(<SidebarDemo />);
    expect(screen.getByRole('link', { name: 'Today' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'History' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Learning Turkish' })).toBeInTheDocument();
  });

  it('shows tooltips with the row names only in the collapsed rail', async () => {
    render(<SidebarDemo />);
    const history = screen.getByRole('link', { name: 'History' });

    act(() => history.focus());
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    act(() => history.blur());

    await userEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    act(() => history.focus());
    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('History');
    expect(history).toHaveAccessibleName('History');
    expect(history).toHaveAccessibleDescription('History');
  });

  it('remembers the collapsed state', () => {
    window.localStorage.setItem(KEY, 'collapsed');
    render(<SidebarDemo />);
    expect(screen.getByRole('button', { name: 'Toggle sidebar' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('complementary', { name: 'Daybranch' })).toHaveAttribute('data-state', 'collapsed');
  });

  it('can be controlled and exposes its state through useSidebar', async () => {
    const onOpenChange = vi.fn();
    function State() {
      const { state } = useSidebar();
      return <p>Sidebar is {state}</p>;
    }
    render(
      <SidebarProvider open={false} onOpenChange={onOpenChange} storageKey={false} className="h-96 min-h-0">
        <Sidebar variant="container" aria-label="Drops">
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox">
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarTrigger />
        <State />
      </SidebarProvider>,
    );
    expect(screen.getByText('Sidebar is collapsed')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByText('Sidebar is collapsed')).toBeInTheDocument();
  });

  it('becomes a sheet below 768px', async () => {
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
    render(<SidebarDemo />);
    expect(screen.queryByRole('complementary', { name: 'Daybranch' })).not.toBeInTheDocument();
    const trigger = screen.getByRole('button', { name: 'Toggle sidebar' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    const sheet = await screen.findByRole('dialog', { name: 'Navigation' });
    expect(sheet).toContainElement(screen.getByRole('link', { name: 'Today' }));

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SidebarDemo />);
    await expectAccessible(container);
  });

  it('collapsed rail has no accessibility violations', async () => {
    window.localStorage.setItem(KEY, 'collapsed');
    const { container } = render(<SidebarDemo />);
    await expectAccessible(container);
  });
});
