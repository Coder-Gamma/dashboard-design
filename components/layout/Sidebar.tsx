"use client";

import {
  LayoutDashboard,
  Folder,
  Mail,
  Settings,
  LogOut,
  CircleHelp,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useProjectDialogStore } from "@/store/useProjectDialogStore";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Folder, label: "Projects", href: "/projects" },
  { icon: Mail, label: "Messages", href: "/messages" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const openProjectDialog = useProjectDialogStore((state) => state.open);

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r border-[#C7C4D733] bg-[#F8FAFC] p-4 gap-2 ">
      <div className="flex flex-col ">
        <div className="py-8 px-4 gap-y-1">
          <h1 className="text-[18px] leading-7 font-extrabold tracking-[-0.45px] text-[#0F172A]">
            The Artisan
          </h1>
          <p className="text-[12px] font-normal uppercase leading-4 tracking-[1.2px] text-[# 64748B]">
            Creative Studio
          </p>
        </div>
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-[8px] px-4 py-3 text-[14px] transition-colors duration-200 ",
                  isActive
                    ? "bg-[#FFFFFF] text-[#4a45d7] ring-1 ring-[#e7eaf2]"
                    : "text-[#4d5d78] hover:bg-[#eaedf5]",
                )}
              >
                <item.icon
                  size={18}
                  className={isActive ? "text-[#4F46E5]" : ""}
                />
                <span className="text-[14px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto pt-4 border-t border-[#C7C4D71A] flex flex-col gap-1 ">
        <Button
          type="button"
          onClick={openProjectDialog}
          className="h-12 w-full rounded-[9px] bg-linear-to-r from-[#3523ba] to-[#4a3ddd] py-0 text-[14px] font-semibold text-white shadow-[0_7px_18px_rgba(69,62,214,0.24)] hover:from-[#311fae] hover:to-[#4336d2]"
        >
          New Project
        </Button>

        <div className="space-y-1 pt-1">
          <div className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[#4d5d78] transition-colors hover:bg-[#eaedf5]">
            <CircleHelp size={20} />
            <span className="text-[14px] font-medium">Support</span>
          </div>
          <div className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[#4d5d78] transition-colors hover:bg-[#eaedf5]">
            <LogOut size={20} />
            <span className="text-[14px] font-medium">Log out</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
