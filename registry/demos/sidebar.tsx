import {
  ClockIcon,
  GearIcon,
  GitBranchIcon,
  GitCommitIcon,
  GitPullRequestIcon,
  HouseIcon,
  StarIcon,
} from '@phosphor-icons/react';

import { Logo } from '@/components/ui/mark';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';

const days = [
  { label: 'Today', href: '#today', Icon: HouseIcon, active: true },
  { label: 'History', href: '#history', Icon: ClockIcon },
  { label: 'Starred days', href: '#starred', Icon: StarIcon },
];

const branches = [
  { label: 'Learning Turkish', href: '#learning-turkish' },
  { label: 'Morning runs', href: '#morning-runs' },
  { label: 'Kitchen garden', href: '#kitchen-garden' },
];

const commits = [
  { time: '07:10', text: 'Ran 5 km along the river', branch: 'Morning runs' },
  { time: '09:30', text: 'Finished lesson 12: the past tense', branch: 'Learning Turkish' },
  { time: '12:45', text: 'Planted the second row of basil', branch: 'Kitchen garden' },
  { time: '18:20', text: 'Read twenty pages before dinner', branch: 'main' },
];

export default function SidebarDemo() {
  return (
    <SidebarProvider
      storageKey="daybranch-demo-sidebar"
      data-accent="brass"
      className="h-[560px] min-h-0 overflow-hidden rounded-tile bg-paper shadow-[inset_0_0_0_1px_var(--line)]"
    >
      <Sidebar variant="container" aria-label="Daybranch">
        <SidebarHeader>
          <Logo markSize={28}>Daybranch</Logo>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Your days</SidebarGroupLabel>
            <SidebarMenu>
              {days.map(({ label, href, Icon, active }) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton asChild isActive={active} tooltip={label}>
                    <a href={href}>
                      <Icon weight="bold" />
                      <span>{label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Directions</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Open branches">
                  <a href="#branches">
                    <GitBranchIcon weight="bold" />
                    <span>Open branches</span>
                  </a>
                </SidebarMenuButton>
                <SidebarMenuBadge>
                  3<span className="sr-only"> open</span>
                </SidebarMenuBadge>
                <SidebarMenuSub>
                  {branches.map(({ label, href }) => (
                    <SidebarMenuSubItem key={label}>
                      <SidebarMenuSubButton asChild>
                        <a href={href}>
                          <span>{label}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Merged">
                  <a href="#merged">
                    <GitPullRequestIcon weight="bold" />
                    <span>Merged</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings">
                <a href="#settings">
                  <GearIcon weight="bold" />
                  <span>Settings</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset asChild>
        <div className="min-h-0 overflow-y-auto">
          <div className="flex h-18 shrink-0 items-center gap-3 border-b border-line px-5">
            <SidebarTrigger />
            <p className="text-[15px] font-semibold">Tuesday, 8 December</p>
          </div>
          <div className="grid gap-5 p-6 sm:p-8">
            <div className="grid gap-1.5">
              <h2 className="text-[30px] leading-none">Today</h2>
              <p className="text-[15px] text-soft">Four small steps on three branches.</p>
            </div>
            <ol className="grid gap-2">
              {commits.map(({ time, text, branch }) => (
                <li key={time} className="flex items-start gap-3 rounded-card bg-panel p-4">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-ink">
                    <GitCommitIcon weight="bold" aria-hidden="true" className="size-4" />
                  </span>
                  <div className="grid min-w-0 gap-1">
                    <p className="text-[15px] font-medium">{text}</p>
                    <p className="text-sm text-soft">
                      {time} on {branch}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
