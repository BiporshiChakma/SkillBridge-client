


import { ReactNode } from "react";

import {
  AppSidebar,
  UserRole,
} from "@/components/app-sidebar2";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { Separator } from "@/components/ui/separator";
import { Navbar1 } from "@/components/layout/modules/homepage/navbar1";

interface DashboardLayoutProps {
  admin: ReactNode;
  tutor: ReactNode;
  user: ReactNode;
}

export default async function DashboardLayout({
  admin,
  tutor,
  user,
}: DashboardLayoutProps) {

  // Change this role to test
  const userInfo = {
    role: "admin" as UserRole,
  };

  const renderContent = () => {
    switch (userInfo.role) {
      case "admin":
        return admin;

      case "tutor":
        return tutor;

      default:
        return user;
    }
  };

  return (
 
    <SidebarProvider>
    
      <AppSidebar role={userInfo.role} />

      <SidebarInset>
        
        <header className="flex h-16 items-center gap-2 border-b px-4">
          <SidebarTrigger />

          <Separator
            orientation="vertical"
            className="h-4"
          />

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard">
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              <BreadcrumbItem>
                <BreadcrumbPage>Overview</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
   
  );
}