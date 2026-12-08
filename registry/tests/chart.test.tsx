import { render, screen, within } from '@testing-library/react';
import { Bar, BarChart, Pie, PieChart } from 'recharts';

import {
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import ChartDemo from '@/demos/chart';
import { expectAccessible } from '../../test/a11y';

const drops = [
  { day: 'Mon', sent: 42, received: 18 },
  { day: 'Tue', sent: 58, received: 25 },
];

const config = {
  sent: { label: 'Sent' },
  received: { label: 'Received', color: 'var(--indigo)' },
} satisfies ChartConfig;

function DropsChart() {
  return (
    <ChartContainer
      config={config}
      title="Drops per day"
      description="More drops were sent than received."
      data={drops}
      labelKey="day"
      labelName="Day"
      initialDimension={{ width: 480, height: 240 }}
      style={{ width: 480, height: 240 }}
    >
      <BarChart data={drops}>
        <Bar dataKey="sent" fill="var(--color-sent)" />
        <Bar dataKey="received" fill="var(--color-received)" />
      </BarChart>
    </ChartContainer>
  );
}

describe('Chart', () => {
  it('renders a figure named by its title and described by its description', () => {
    render(<DropsChart />);
    const figure = screen.getByRole('figure', { name: 'Drops per day' });
    expect(figure).toHaveAttribute('data-slot', 'chart');
    expect(figure).toHaveAccessibleDescription('More drops were sent than received.');
  });

  it('sets a colour variable per series, defaulting to the app colours', () => {
    render(<DropsChart />);
    const figure = screen.getByRole('figure', { name: 'Drops per day' });
    expect(figure.style.getPropertyValue('--color-sent')).toBe('var(--terra)');
    expect(figure.style.getPropertyValue('--color-received')).toBe('var(--indigo)');
    expect(figure.style.width).toBe('480px');
  });

  it('adds a visually hidden table of the data', () => {
    render(<DropsChart />);
    const table = screen.getByRole('table', { name: 'Drops per day' });
    expect(table).toHaveClass('sr-only');
    expect(within(table).getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['Day', 'Sent', 'Received']);
    const tuesday = within(table).getByRole('row', { name: /Tue/ });
    expect(within(tuesday).getByRole('rowheader')).toHaveTextContent('Tue');
    expect(within(tuesday).getAllByRole('cell').map((td) => td.textContent)).toEqual(['58', '25']);
  });

  it('leaves the table out without data', () => {
    render(
      <ChartContainer config={config} title="Drops per day">
        <PieChart>
          <Pie data={drops} dataKey="sent" nameKey="day" />
        </PieChart>
      </ChartContainer>,
    );
    expect(screen.getByRole('figure', { name: 'Drops per day' })).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  // ResponsiveContainer renders nothing until it has a size; jsdom never measures one.
  const size = { width: 480, height: 240 };

  // ...so give every element a real box while these tests run, as a browser would.
  function withLayout() {
    const rect = { x: 0, y: 0, top: 0, left: 0, right: 480, bottom: 240, width: 480, height: 240, toJSON: () => ({}) };
    const spies = [
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect as DOMRect),
      vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(480),
      vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(240),
      vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(480),
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(240),
    ];
    return () => spies.forEach((s) => s.mockRestore());
  }

  it('tooltip content shows the label, coloured series names and formatted values', () => {
    const restore = withLayout();
    render(
      <ChartContainer config={config} title="Drops per day" initialDimension={size}>
        <ChartTooltipContent
          active
          label="Tue"
          payload={[
            { dataKey: 'sent', name: 'sent', value: 1580, color: 'var(--color-sent)', graphicalItemId: 'a' },
            { dataKey: 'received', name: 'received', value: 25, color: 'var(--color-received)', graphicalItemId: 'b' },
          ]}
          valueFormatter={(value) => `${value} drops`}
        />
      </ChartContainer>,
    );
    const tooltip = document.querySelector('[data-slot="chart-tooltip"]') as HTMLElement;
    expect(tooltip).toHaveClass('bg-panel', 'rounded-card', 'shadow-pop');
    expect(within(tooltip).getByText('Tue')).toBeInTheDocument();
    expect(within(tooltip).getByText('Sent')).toBeInTheDocument();
    expect(within(tooltip).getByText('1580 drops')).toBeInTheDocument();
    expect(within(tooltip).getByText('Received')).toBeInTheDocument();
    restore();
  });

  it('tooltip renders nothing when inactive', () => {
    render(
      <ChartContainer config={config} title="Drops per day" initialDimension={size}>
        <ChartTooltipContent active={false} payload={[]} />
      </ChartContainer>,
    );
    expect(document.querySelector('[data-slot="chart-tooltip"]')).toBeNull();
  });

  it('legend content lists series by their labels', () => {
    const restore = withLayout();
    render(
      <ChartContainer config={config} title="Drops per day" initialDimension={size}>
        <ChartLegendContent
          payload={[
            { value: 'sent', dataKey: 'sent', color: 'var(--color-sent)' },
            { value: 'received', dataKey: 'received', color: 'var(--color-received)' },
          ]}
        />
      </ChartContainer>,
    );
    const legend = document.querySelector('[data-slot="chart-legend"]') as HTMLElement;
    expect(within(legend).getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Sent', 'Received']);
    restore();
  });

  it('demo shows three named charts with hidden tables', () => {
    render(<ChartDemo />);
    for (const name of ['Tasks done per week', 'Drops per day', 'Storage by file type']) {
      expect(screen.getByRole('figure', { name })).toBeInTheDocument();
      expect(screen.getByRole('table', { name })).toBeInTheDocument();
    }
    const storage = screen.getByRole('table', { name: 'Storage by file type' });
    expect(within(storage).getByRole('rowheader', { name: 'Video' })).toBeInTheDocument();
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<ChartDemo />);
    await expectAccessible(container);
  });
});
