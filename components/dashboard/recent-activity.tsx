import MemberAvatar from "@/components/dashboard/member-avatar";
import { recentActivities, teamById } from "@/lib/dashboard-data";

export default function RecentActivity() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[29px] font-bold text-[#1e222d]">
          Recent Activity
        </h3>
        <button
          type="button"
          className="text-sm font-semibold text-[#4b45da] transition-opacity hover:opacity-80"
        >
          View all
        </button>
      </div>

      <div className="rounded-2xl border border-[#ebedf4] bg-white px-5 py-4 shadow-[0_1px_0_rgba(16,24,40,0.02)]">
        {recentActivities.map((item) => {
          const member =
            item.actorId === "system" ? null : teamById[item.actorId];

          return (
            <div
              key={item.id}
              className="flex items-start gap-3 border-b border-[#f0f2f8] py-4 last:border-b-0 last:pb-1 first:pt-1"
            >
              <MemberAvatar
                member={member ?? undefined}
                isSystem={item.actorId === "system"}
              />

              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-6 text-[#4b5164]">
                  <span className="font-semibold text-[#1f2430]">
                    {member?.name ?? "System"}
                  </span>{" "}
                  {item.message}{" "}
                  <span className="font-semibold text-[#453ed6]">
                    {item.accentText}
                  </span>{" "}
                  {item.suffix}
                </p>
                <p className="mt-0.5 text-[12px] text-[#a1a8bc]">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
