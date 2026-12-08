import * as React from 'react';

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar';

export default function MenubarDemo() {
  const [showTimeline, setShowTimeline] = React.useState(true);
  const [showMerged, setShowMerged] = React.useState(false);
  const [zoom, setZoom] = React.useState('day');

  return (
    <Menubar aria-label="Daybranch">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New branch <MenubarShortcut>Ctrl B</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            New commit <MenubarShortcut>Ctrl Enter</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Open a day</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>As Markdown</MenubarItem>
              <MenubarItem>As a calendar file</MenubarItem>
              <MenubarItem>As a picture</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem variant="danger">Delete this branch</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>Ctrl Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>Ctrl Y</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Rename branch</MenubarItem>
          <MenubarItem>Merge into today</MenubarItem>
          <MenubarItem disabled>Revert last commit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={showTimeline} onCheckedChange={setShowTimeline}>
            Show the timeline
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={showMerged} onCheckedChange={setShowMerged}>
            Show merged branches
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel inset>Zoom</MenubarLabel>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarRadioItem value="day">Day</MenubarRadioItem>
            <MenubarRadioItem value="week">Week</MenubarRadioItem>
            <MenubarRadioItem value="month">Month</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
