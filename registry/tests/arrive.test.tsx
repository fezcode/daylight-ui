import { act, render, screen } from '@testing-library/react';

import { Arrive } from '@/components/ui/arrive';
import ArriveDemo from '@/demos/arrive';
import { expectAccessible } from '../../test/a11y';

function reducedMotion(matches: boolean) {
  return ((query: string) => ({
    matches: matches && query.includes('reduce'),
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

describe('Arrive', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('eases its content in once it intersects', () => {
    render(
      <Arrive delay={200}>
        <p>Three small apps</p>
      </Arrive>,
    );
    const host = screen.getByText('Three small apps').parentElement!;
    expect(host).toHaveAttribute('data-slot', 'arrive');
    expect(host).toHaveAttribute('data-state', 'in');
    expect(host).toHaveClass('opacity-100');
    expect(host).not.toHaveClass('opacity-0');
    expect(host.style.transitionDelay).toBe('200ms');
  });

  it('waits, hidden only visually, until it scrolls into view', () => {
    // A holder object, so TypeScript doesn't narrow an assigned-in-a-closure `let` to undefined.
    const pending: { fire?: () => void } = {};
    class Pending {
      constructor(private cb: IntersectionObserverCallback) {}
      observe(target: Element) {
        pending.fire = () =>
          this.cb([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    vi.stubGlobal('IntersectionObserver', Pending);
    render(
      <Arrive>
        <h3>Later</h3>
      </Arrive>,
    );
    // Still in the accessibility tree while waiting: role queries skip hidden content.
    const heading = screen.getByRole('heading', { name: 'Later' });
    const host = heading.parentElement!;
    expect(host).toHaveAttribute('data-state', 'waiting');
    expect(host).toHaveClass('opacity-0');
    expect(host).not.toHaveAttribute('aria-hidden');

    expect(pending.fire).toBeDefined();
    act(() => pending.fire?.());
    expect(host).toHaveAttribute('data-state', 'in');
    expect(host).not.toHaveClass('opacity-0');
  });

  it('shows content at once under reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(reducedMotion(true));
    const observe = vi.spyOn(IntersectionObserver.prototype, 'observe');
    render(
      <Arrive>
        <p>Still</p>
      </Arrive>,
    );
    expect(screen.getByText('Still').parentElement).toHaveAttribute('data-state', 'in');
    expect(observe).not.toHaveBeenCalled();
  });

  it('shows content at once without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(
      <Arrive>
        <p>No observer</p>
      </Arrive>,
    );
    expect(screen.getByText('No observer').parentElement).toHaveAttribute('data-state', 'in');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ArriveDemo />);
    expect(screen.getAllByRole('heading')).toHaveLength(3);
    await expectAccessible(container);
  });
});
