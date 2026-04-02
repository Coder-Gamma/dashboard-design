"use client";

import {
  LayoutGrid,
  ClipboardClock,
  CircleCheckBig,
  WalletCards,
} from "lucide-react";
import StatCard from "@/components/dashboard/stat-card";
import TopBar from "@/components/dashboard/top-bar";
import RecentActivity from "@/components/dashboard/recent-activity";
import CapacityCard from "@/components/dashboard/capacity-card";
import CoreTeamCard from "@/components/dashboard/core-team-card";
import { useProjectStore } from "@/store/useProjectStore";

export default function DashboardPage() {
  const projects = useProjectStore((state) => state.projects);

  return (
    <div className="min-h-screen bg-[#f3f4f8]">
      <TopBar />

      <main className="mx-auto max-w-7xl p-10">
        <section className="space-y-10">
          <header className="max-w-4xl space-y-3">
            <h2 className="text-[36px] font-bold leading-10 tracking-[-0.09px] text-[#1d2230]">
              Welcome back, Julian.
            </h2>
            <p className="w-2xl text-[16px] leading-6.5 text-[#70778e]">
              Your studio is currently managing{" "}
              <span className="font-semibold text-brand">
                {projects.length} active projects
              </span>
              . Most milestones are on track for completion this week.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Projects"
              value={48}
              icon={LayoutGrid}
              topLabel="+4%"
            />
            <StatCard
              title="Active Projects"
              value={projects.length || 12}
              icon={ClipboardClock}
              topLabel="In progress"
              topLabelTone="neutral"
            />
            <StatCard
              title="Completed Projects"
              value={36}
              icon={CircleCheckBig}
              iconTone="success"
              topLabel="All time"
              topLabelTone="badge-success"
            />
            <StatCard
              title="Total Earnings"
              value="142,400"
              icon={WalletCards}
              variant="primary"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)] xl:items-start">
            <RecentActivity />

            <div className="space-y-5">
              <CapacityCard />
              <CoreTeamCard />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
