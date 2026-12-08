import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar';

const people = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson'];

export default function AvatarDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Avatar size="sm">
          <AvatarFallback name="Ada Lovelace" />
        </Avatar>
        <Avatar>
          <AvatarFallback name="Grace Hopper" />
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback name="Alan Turing" />
        </Avatar>
      </div>
      <div className="flex items-center gap-3">
        <AvatarGroup role="group" aria-label="Shared with">
          {people.map((name) => (
            <Avatar key={name}>
              <AvatarFallback name={name} />
            </Avatar>
          ))}
          <Avatar>
            <AvatarFallback role="img" aria-label="3 more people">
              +3
            </AvatarFallback>
          </Avatar>
        </AvatarGroup>
        <p className="text-sm text-soft">Shared with 7 people</p>
      </div>
    </div>
  );
}
