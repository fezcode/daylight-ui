import * as React from 'react';
import { BellIcon, CaretRightIcon, DeviceMobileIcon, HardDrivesIcon } from '@phosphor-icons/react';

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '@/components/ui/item';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';

export default function ItemDemo() {
  const notificationsId = React.useId();
  const notificationsHintId = React.useId();
  const storageId = React.useId();
  const [notify, setNotify] = React.useState(true);

  return (
    <ItemGroup className="w-full max-w-md rounded-tile bg-panel p-2">
      <Item>
        <ItemMedia variant="icon" data-accent="terra">
          <BellIcon weight="bold" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle id={notificationsId}>Notifications</ItemTitle>
          <ItemDescription id={notificationsHintId}>Due dates, mentions and finished uploads.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Switch
            checked={notify}
            onCheckedChange={setNotify}
            aria-labelledby={notificationsId}
            aria-describedby={notificationsHintId}
          />
        </ItemActions>
      </Item>

      <ItemSeparator />

      <Item>
        <ItemMedia variant="icon" data-accent="sage">
          <HardDrivesIcon weight="bold" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle id={storageId}>Storage</ItemTitle>
          <ItemDescription>1.2 GB of 2 GB used</ItemDescription>
          <Progress value={60} aria-labelledby={storageId} className="mt-1.5 h-2" />
        </ItemContent>
      </Item>

      <ItemSeparator />

      <Item asChild>
        <a href="#connected-devices">
          <ItemMedia variant="icon" data-accent="indigo">
            <DeviceMobileIcon weight="bold" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Connected devices</ItemTitle>
            <ItemDescription>Your laptop, your phone and one tablet</ItemDescription>
          </ItemContent>
          <ItemActions>
            <CaretRightIcon weight="bold" aria-hidden="true" className="size-4 text-soft" />
          </ItemActions>
        </a>
      </Item>
    </ItemGroup>
  );
}
