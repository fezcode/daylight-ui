import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import AccordionDemo from '@/demos/accordion';
import { expectAccessible } from '../../test/a11y';

const KEEP = 'How long do drops stay around?';
const WHO = 'Who can see a drop?';
const SIZE = 'Is there a size limit?';

describe('Accordion', () => {
  it('opens one answer at a time', async () => {
    render(<AccordionDemo />);
    const keep = screen.getByRole('button', { name: KEEP });
    const who = screen.getByRole('button', { name: WHO });
    expect(keep).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: KEEP })).toHaveTextContent('Seven days by default');
    expect(screen.queryByRole('region', { name: WHO })).not.toBeInTheDocument();

    await userEvent.click(who);
    expect(who).toHaveAttribute('aria-expanded', 'true');
    expect(keep).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('region', { name: WHO })).toHaveTextContent('Only the devices');
    expect(screen.queryByRole('region', { name: KEEP })).not.toBeInTheDocument();
  });

  it('puts each trigger in a heading', () => {
    render(<AccordionDemo />);
    expect(screen.getByRole('heading', { name: SIZE })).toContainElement(screen.getByRole('button', { name: SIZE }));
  });

  it('moves between triggers with the arrow keys and toggles with Enter and Space', async () => {
    render(<AccordionDemo />);
    const keep = screen.getByRole('button', { name: KEEP });
    const who = screen.getByRole('button', { name: WHO });
    const size = screen.getByRole('button', { name: SIZE });

    await userEvent.tab();
    expect(keep).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(who).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    expect(who).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard(' ');
    expect(who).toHaveAttribute('aria-expanded', 'false');

    await userEvent.keyboard('{End}');
    expect(size).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(keep).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(size).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(keep).toHaveFocus();
  });

  it('can keep several open with type="multiple"', async () => {
    render(
      <Accordion type="multiple">
        <AccordionItem value="a">
          <AccordionTrigger>Notifications</AccordionTrigger>
          <AccordionContent>Sent when a drop arrives.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Storage</AccordionTrigger>
          <AccordionContent>1.2 GB of 10 GB used.</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Notifications' }));
    await userEvent.click(screen.getByRole('button', { name: 'Storage' }));
    expect(screen.getByRole('button', { name: 'Notifications' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Storage' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<AccordionDemo />);
    await expectAccessible(container);
  });
});
