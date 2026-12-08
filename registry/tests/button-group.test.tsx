import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from '@/components/ui/button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group';
import ButtonGroupDemo from '@/demos/button-group';
import { expectAccessible } from '../../test/a11y';

describe('ButtonGroup', () => {
  it('is a named group of buttons', () => {
    render(<ButtonGroupDemo />);
    const nav = screen.getByRole('group', { name: 'Task navigation' });
    expect(nav).toHaveAttribute('data-slot', 'button-group');
    expect(nav).toHaveAttribute('data-orientation', 'horizontal');
    expect(within(nav).getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual([
      'Previous task',
      'Next task',
    ]);
    expect(screen.getByRole('group', { name: 'Zoom' })).toHaveAttribute('data-orientation', 'vertical');
  });

  it('keeps each button working on its own', async () => {
    render(<ButtonGroupDemo />);
    const previous = screen.getByRole('button', { name: 'Previous task' });
    const next = screen.getByRole('button', { name: 'Next task' });
    expect(previous).toBeDisabled();
    expect(screen.getByText('Call the plumber')).toBeInTheDocument();

    await userEvent.click(next);
    expect(screen.getByText('Renew the passport')).toBeInTheDocument();
    expect(previous).toBeEnabled();

    await userEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
    expect(screen.getByText('Board at 125%')).toBeInTheDocument();
  });

  it('moves through the buttons with Tab', async () => {
    render(
      <ButtonGroup aria-label="Format">
        <Button variant="quiet">Bold</Button>
        <Button variant="quiet">Italic</Button>
      </ButtonGroup>,
    );
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus();
  });

  it('joins horizontally or vertically by squaring the inner corners', () => {
    render(
      <>
        <ButtonGroup aria-label="Row">
          <Button>One</Button>
          <Button>Two</Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Column" orientation="vertical" className="w-40">
          <Button>Up</Button>
          <Button>Down</Button>
        </ButtonGroup>
      </>,
    );
    const row = screen.getByRole('group', { name: 'Row' });
    expect(row.className).toContain('*:not-first:rounded-l-none');
    expect(row.className).toContain('*:not-last:rounded-r-none');
    expect(row.className).toContain('gap-px');
    const column = screen.getByRole('group', { name: 'Column' });
    expect(column.className).toContain('flex-col');
    expect(column.className).toContain('*:not-first:rounded-t-none');
    expect(column.className).toContain('w-40');
    expect(column.className).not.toContain('w-fit');
  });

  it('renders a separator and a text label', () => {
    render(
      <ButtonGroup aria-label="Due">
        <ButtonGroupText>Due</ButtonGroupText>
        <Button>Today</Button>
        <ButtonGroupSeparator />
        <Button>Later</Button>
      </ButtonGroup>,
    );
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveAttribute('data-slot', 'button-group-separator');
    expect(screen.getByText('Due')).toHaveAttribute('data-slot', 'button-group-text');
  });

  it('renders ButtonGroupText as its child with asChild', () => {
    render(
      <ButtonGroup aria-label="Search">
        <ButtonGroupText asChild>
          <label htmlFor="list-search">List</label>
        </ButtonGroupText>
        <input id="list-search" />
      </ButtonGroup>,
    );
    const label = screen.getByText('List');
    expect(label.tagName).toBe('LABEL');
    expect(label).toHaveAttribute('data-slot', 'button-group-text');
    expect(screen.getByRole('textbox', { name: 'List' })).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ButtonGroupDemo />);
    await expectAccessible(container);
  });
});
