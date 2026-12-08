import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Slider } from '@/components/ui/slider';
import SliderDemo from '@/demos/slider';
import { expectAccessible } from '../../test/a11y';

describe('Slider', () => {
  it('names its single thumb from aria-label and moves with the arrow keys', async () => {
    const onChange = vi.fn();
    render(<Slider aria-label="Volume" defaultValue={[40]} onValueChange={onChange} />);
    const thumb = screen.getByRole('slider', { name: 'Volume' });
    expect(thumb).toHaveAttribute('aria-valuenow', '40');
    await userEvent.tab();
    expect(thumb).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(thumb).toHaveAttribute('aria-valuenow', '41');
    expect(onChange).toHaveBeenLastCalledWith([41]);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(thumb).toHaveAttribute('aria-valuenow', '39');
  });

  it('jumps to the ends with Home and End', async () => {
    render(<Slider aria-label="Volume" defaultValue={[40]} min={10} max={90} />);
    const thumb = screen.getByRole('slider', { name: 'Volume' });
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    expect(thumb).toHaveAttribute('aria-valuenow', '90');
    await userEvent.keyboard('{Home}');
    expect(thumb).toHaveAttribute('aria-valuenow', '10');
  });

  it('renders one thumb per value for a range', async () => {
    const onChange = vi.fn();
    render(<Slider defaultValue={[20, 80]} thumbLabels={['From', 'To']} onValueChange={onChange} />);
    const from = screen.getByRole('slider', { name: 'From' });
    const to = screen.getByRole('slider', { name: 'To' });
    await userEvent.tab();
    expect(from).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(from).toHaveAttribute('aria-valuenow', '21');
    expect(to).toHaveAttribute('aria-valuenow', '80');
    expect(onChange).toHaveBeenLastCalledWith([21, 80]);
    await userEvent.tab();
    expect(to).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(to).toHaveAttribute('aria-valuenow', '79');
  });

  it('labels the demo thumbs and updates the readout', async () => {
    render(<SliderDemo />);
    const keep = screen.getByRole('slider', { name: 'Keep drops for' });
    expect(screen.getByRole('slider', { name: 'Day starts' })).toHaveAttribute('aria-valuenow', '9');
    expect(screen.getByRole('slider', { name: 'Day ends' })).toHaveAttribute('aria-valuenow', '17');
    await userEvent.tab();
    expect(keep).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByText('8 days')).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<SliderDemo />);
    await expectAccessible(container);
  });
});
