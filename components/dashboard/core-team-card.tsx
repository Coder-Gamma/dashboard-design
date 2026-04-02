import MemberAvatar from "@/components/dashboard/member-avatar";
import { teamMembers } from "@/lib/dashboard-data";

export default function CoreTeamCard() {
  return (
    <section className="rounded-2xl border border-[#ebedf4] bg-white px-5 py-5">
      <h3 className="text-[28px] font-bold text-[#1f2430]">Core Team</h3>

      <div className="mt-5 space-y-4">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex min-w-0 items-center gap-3">
              <MemberAvatar member={member} />
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#222834]">
                  {member.name}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#a2a9bc]">
                  {member.role}
                </p>
              </div>
            </div>
            <span
              className={
                member.status === "active"
                  ? "h-2 w-2 rounded-full bg-[#17a36f]"
                  : "h-2 w-2 rounded-full bg-[#c4c7d3]"
              }
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="mt-6 h-11 w-full rounded-xl border border-[#e4e7f1] text-[13px] font-semibold text-[#283043] transition-colors hover:bg-[#f4f6fb]"
      >
        Manage Permissions
      </button>
    </section>
  );
}
