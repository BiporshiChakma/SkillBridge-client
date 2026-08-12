"use client";

import * as React from "react";
import Link from "next/link";

import { SearchForm } from "@/components/search-form";
import { VersionSwitcher } from "@/components/version-switcher";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

export type UserRole = "admin" | "tutor" | "user";

interface SidebarItem {
  title: string;
  url: string;
}

interface SidebarGroupType {
  title: string;
  items: SidebarItem[];
}

const sidebarMenus: Record<UserRole, SidebarGroupType[]> = {
  admin: [
    {
      title: "Administration",
      items: [
        {
          title: "Dashboard",
          url: "/admin-dashboard",
        },
        {
          title: "Profile",
          url: "/admin-dashboard/profile",
        },
        {
          title: "Get All Users",
          url: "/admin-dashboard/getallusers",
        },
        {
          title: "category",
          url: "/admin-dashboard/category",
        },
           {
          title: "Slots",
          url: "/admin-dashboard/abilityslot",
        },
        {
          title: "bookings",
          url: "/admin-dashboard/booking",
        },
         
        {
          title: "Manage Users",
          url: "/admin-dashboard/ManageTutor",
        },
      ],
    },
  ],

  tutor: [
    {
      title: "Tutor",
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
        },
        {
          title: "Profile",
          url: "/tutor-dashboard/profile",
        },
         {
          title: "Category",
          url: "/tutor-dashboard/category",
        },
        {
          title: "Slot",
          url: "/tutor-dashboard/ability-slot",
        },
        {
          title: "Bookings",
          url: "/tutor-dashboard/bookings",
        },
        {
          title: "Availability",
          url: "/tutor-dashboard/availability",
        },
      ],
    },
  ],

  user: [
    {
      title: "Student",
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
        },
         {
          title: "Demo",
          url: "/dashboard/demo",
        },
        {
          title: "Profile",
          url: "/dashboard/profile",
        },
        {
          title: "Book a slot",
          url: "/dashboard/slot",
        },
        {
          title: "My Bookings",
          url: "/dashboard/my-bookings",
        },
      ],
    },
  ],
};

interface AppSidebarProps
  extends React.ComponentProps<typeof Sidebar> {
  role: UserRole;
}

export function AppSidebar({
  role,
  ...props
}: AppSidebarProps) {

  const navMain = sidebarMenus[role] ?? [];

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        

        <SearchForm />
      </SidebarHeader>

      <SidebarContent>
        {navMain.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>
              {group.title}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild>
                      <Link href={item.url}>
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}