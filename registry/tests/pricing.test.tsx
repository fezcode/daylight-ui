import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PricingBlock from '../blocks/pricing';
import { expectAccessible } from '../../test/a11y';

describe('Pricing block', () => {
  it('renders a whole page: header, main and footer', () => {
    render(<PricingBlock />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Fezcode Studio, home' })).toBeInTheDocument();
    expect(within(banner).getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
    const nav = within(banner).getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Pricing' })).toHaveAttribute('aria-current', 'page');

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Simple prices for small apps' })).toBeInTheDocument();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('navigation', { name: 'Footer' })).toBeInTheDocument();
  });

  it('shows three plans with the recommended one marked', () => {
    render(<PricingBlock />);
    const plans = screen.getByRole('region', { name: 'Plans' });
    const items = within(plans).getAllByRole('listitem').filter((li) => li.parentElement?.parentElement === plans);
    expect(items).toHaveLength(3);
    for (const name of ['Free', 'Studio', 'Team']) {
      expect(within(plans).getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
    const studio = within(plans).getByRole('heading', { name: 'Studio' }).closest('[data-slot="card"]') as HTMLElement;
    expect(within(studio).getByText('Recommended')).toBeInTheDocument();
    expect(within(studio).getByText('Publish guides on Cogas')).toBeInTheDocument();
    expect(within(studio).getByRole('link', { name: 'Choose Studio' })).toHaveAttribute('href', '/sign-up?plan=studio');
    expect(within(plans).getByRole('link', { name: 'Start for free' })).toBeInTheDocument();
    expect(within(plans).getByRole('link', { name: 'Choose Team' })).toBeInTheDocument();
  });

  it('switches prices between monthly and yearly', async () => {
    render(<PricingBlock />);
    const group = screen.getByRole('radiogroup', { name: 'Billing period' });
    const monthly = within(group).getByRole('radio', { name: 'Monthly' });
    const yearly = within(group).getByRole('radio', { name: 'Yearly' });
    expect(monthly).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('$4')).toBeInTheDocument();
    expect(screen.getByText('$12')).toBeInTheDocument();
    expect(screen.getAllByText('per month')).toHaveLength(3);

    await userEvent.click(yearly);
    expect(yearly).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('$40')).toBeInTheDocument();
    expect(screen.getByText('$120')).toBeInTheDocument();
    expect(screen.queryByText('$4')).not.toBeInTheDocument();
    expect(screen.getAllByText('per year')).toHaveLength(3);

    // Clicking the chosen period again keeps it chosen.
    await userEvent.click(yearly);
    expect(yearly).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(monthly);
    expect(screen.getByText('$4')).toBeInTheDocument();
  });

  it('compares the plans in a table', () => {
    render(<PricingBlock />);
    const table = screen.getByRole('table', { name: /Prices are in US dollars/ });
    expect(within(table).getByRole('columnheader', { name: 'Studio' })).toBeInTheDocument();
    const row = within(table).getByRole('rowheader', { name: 'Daybranch' }).closest('tr') as HTMLElement;
    const cells = within(row).getAllByRole('cell');
    expect(cells.map((c) => c.textContent)).toEqual(['Not included', 'Included', 'Included']);
  });

  it('expands an answer in the FAQ', async () => {
    render(<PricingBlock />);
    const faq = screen.getByRole('region', { name: 'Questions' });
    const question = within(faq).getByRole('button', { name: 'Can I switch plans later?' });
    expect(question).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(/Upgrades start right away/)).not.toBeInTheDocument();

    await userEvent.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/Upgrades start right away/)).toBeVisible();

    await userEvent.click(question);
    await waitFor(() => expect(screen.queryByText(/Upgrades start right away/)).not.toBeInTheDocument());
  });

  it('ends with a call to action', () => {
    render(<PricingBlock />);
    const cta = screen.getByRole('region', { name: 'Try every app for a month' });
    expect(within(cta).getByRole('link', { name: 'Start the free month' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<PricingBlock />);
    await expectAccessible(container);
  });
});
