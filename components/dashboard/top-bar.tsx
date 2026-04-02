import { Bell, Search } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

export default function TopBar() {
  return (
    <header className="flex h-16 px-6 py-3 max-w-7xl w-full items-center justify-between border-b border-[#edf2f7] bg-white ">
      <div className="flex flex-1 items-center pr-6">
        <label className="flex h-9 w-full max-w-107.5 items-center rounded-[12px] bg-[#f6f8fc] pl-4 pr-4 text-sm text-[#97a3b8]   ">
          <Search size={13.5} className="shrink-0 text-[#94A3B8]" />
          <input
            aria-label="Search"
            placeholder="Search projects or invoices..."
            className="h-full w-full bg-transparent pl-3 text-[14px] text-[#5f6a80] outline-none placeholder:text-[#a4afc1]"
          />
        </label>
      </div>

      <div className="flex items-center gap-5 pl-6">
        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#64748b] transition-colors hover:bg-[#f3f6fb]"
        >
          <Bell size={18} />
          <span className="absolute right-2.25 top-2.25 h-2 w-2 rounded-full border-2 border-white bg-[#ef4444]" />
        </button>

        <div className="h-10 w-px bg-[#edf1f7]" />

        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="text-[14px] font-semibold text-[#1f2937]">
              Julian Casablancas
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#98a2b3]">
              Premium Architect
            </p>
          </div>
          <Avatar className="h-10 w-10 bg-[#0f172a] text-white shadow-[0_8px_18px_rgba(15,23,42,0.16)]">
            <AvatarImage src="/profile-img.jpg" alt="user avatar" />
          </Avatar>
        </div>
      </div>
    </header>
  );
}
