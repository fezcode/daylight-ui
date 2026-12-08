import { render, screen } from '@testing-library/react';

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage, avatarInitials, avatarTone } from '@/components/ui/avatar';
import AvatarDemo from '@/demos/avatar';
import { expectAccessible } from '../../test/a11y';

describe('Avatar', () => {
  it('shows initials named after the person while there is no image', () => {
    render(
      <Avatar size="lg">
        <AvatarImage src="/ada.jpg" alt="Ada Lovelace" />
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>,
    );
    const fallback = screen.getByRole('img', { name: 'Ada Lovelace' });
    expect(fallback).toHaveAttribute('data-slot', 'avatar-fallback');
    expect(fallback).toHaveTextContent('AL');
    expect(fallback.parentElement).toHaveAttribute('data-slot', 'avatar');
    expect(fallback.parentElement).toHaveAttribute('data-size', 'lg');
    expect(fallback.parentElement!.className).toContain('rounded-full');
  });

  it('picks the same tint for the same name every time', () => {
    expect(avatarTone('Grace Hopper')).toBe(avatarTone('Grace Hopper'));
    expect(['terra', 'sage', 'brass', 'indigo']).toContain(avatarTone('Grace Hopper'));
    render(
      <Avatar>
        <AvatarFallback name="Grace Hopper" />
      </Avatar>,
    );
    const tone = avatarTone('Grace Hopper');
    const fallback = screen.getByRole('img', { name: 'Grace Hopper' });
    expect(fallback).toHaveAttribute('data-tone', tone);
    expect(fallback.className).toContain(`bg-${tone}-tint`);
  });

  it('makes initials from the first and last word', () => {
    expect(avatarInitials('Katherine Coleman Johnson')).toBe('KJ');
    expect(avatarInitials('drops')).toBe('D');
    expect(avatarInitials('  ')).toBe('');
  });

  it('lets children and tone override the fallback', () => {
    render(
      <Avatar>
        <AvatarFallback name="Alan Turing" tone="indigo">
          A
        </AvatarFallback>
      </Avatar>,
    );
    const fallback = screen.getByRole('img', { name: 'Alan Turing' });
    expect(fallback).toHaveTextContent('A');
    expect(fallback.className).toContain('bg-indigo-tint');
  });

  it('stacks avatars in a group', () => {
    const { container } = render(
      <AvatarGroup role="group" aria-label="Shared with">
        <Avatar>
          <AvatarFallback name="Ada Lovelace" />
        </Avatar>
        <Avatar>
          <AvatarFallback name="Grace Hopper" />
        </Avatar>
      </AvatarGroup>,
    );
    const group = screen.getByRole('group', { name: 'Shared with' });
    expect(group).toHaveAttribute('data-slot', 'avatar-group');
    expect(container.querySelectorAll('[data-slot="avatar"]')).toHaveLength(2);
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<AvatarDemo />);
    await expectAccessible(container);
  });
});
