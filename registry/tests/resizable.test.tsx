import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import ResizableDemo from '@/demos/resizable';
import { expectAccessible } from '../../test/a11y';

// jsdom has no layout: every element measures 0px, and the library waits for a
// real size before it applies the layout. Give everything a size.
function giveElementsASize() {
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(800);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(400);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 800,
    bottom: 400,
    width: 800,
    height: 400,
    toJSON: () => ({}),
  } as DOMRect);
}

const valueOf = (el: HTMLElement) => Number(el.getAttribute('aria-valuenow'));

describe('Resizable', () => {
  beforeEach(() => giveElementsASize());
  afterEach(() => vi.restoreAllMocks());

  it('renders a named separator with its current value', async () => {
    render(<ResizableDemo />);
    const handle = screen.getByRole('separator', { name: 'Resize folders' });
    expect(handle).toHaveAttribute('aria-orientation', 'vertical');
    expect(handle).toHaveAttribute('tabindex', '0');
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow'));
    expect(valueOf(handle)).toBeCloseTo(34, 0);
    expect(handle.querySelector('[data-slot="resizable-grip"]')).toBeInTheDocument();
  });

  it('resizes with the arrow keys', async () => {
    render(<ResizableDemo />);
    const handle = screen.getByRole('separator', { name: 'Resize folders' });
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow'));
    const start = valueOf(handle);

    act(() => handle.focus());
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(valueOf(handle)).toBeGreaterThan(start));

    const wider = valueOf(handle);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await waitFor(() => expect(valueOf(handle)).toBeLessThan(wider));
  });

  it('stacks panes with a horizontal line in a vertical group', async () => {
    render(
      <div className="h-80">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="60">Preview</ResizablePanel>
          <ResizableHandle aria-label="Resize preview" />
          <ResizablePanel>Details</ResizablePanel>
        </ResizablePanelGroup>
      </div>,
    );
    const handle = screen.getByRole('separator', { name: 'Resize preview' });
    expect(handle).toHaveAttribute('aria-orientation', 'horizontal');
    expect(handle.querySelector('[data-slot="resizable-grip"]')).not.toBeInTheDocument();
    expect(screen.getByText('Preview')).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ResizableDemo />);
    await waitFor(() => expect(screen.getByRole('separator')).toHaveAttribute('aria-valuenow'));
    await expectAccessible(container);
  });
});
