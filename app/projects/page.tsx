"use client";

import {
  Calendar,
  ChevronDown,
  Plus,
  SlidersHorizontal,
  Upload,
} from "lucide-react";
import TopBar from "@/components/dashboard/top-bar";
import ProjectColumnHeader from "@/components/projects/project-column-header";
import {
  ProgressTaskCard,
  ReviewTaskCard,
  SimpleTaskCard,
} from "@/components/projects/project-cards";
import TinyAvatars from "@/components/projects/tiny-avatars";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f3f4f8]">
      <TopBar />

      <main className="mx-auto max-w-7xl p-10">
        <section className="space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-[36px] font-bold leading-10 text-text-1">
                Active Projects
              </h1>
              <p className="mt-2 text-[16px] text-text-2">
                Managing 12 studio collaborations
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-secondary-2 bg-secondary-3 px-5 text-[15px] font-semibold text-text-2"
              >
                <Upload className="size-4" />
                Export
              </button>
              <button
                type="button"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#3727c7] px-6 text-[15px] font-semibold text-white shadow-[0_8px_18px_rgba(55,39,199,0.3)]"
              >
                <Plus className="size-4" />
                Create Task
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-secondary-2 bg-secondary-1 p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap items-end gap-5">
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-2">
                    Status
                  </p>
                  <button
                    type="button"
                    className="inline-flex h-11 min-w-42.5 items-center justify-between rounded-xl bg-secondary-3 px-4 text-[15px] font-medium text-text-1"
                  >
                    All Status
                    <ChevronDown className="size-4 text-text-2" />
                  </button>
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-2">
                    Deadline
                  </p>
                  <button
                    type="button"
                    className="inline-flex h-11 min-w-42.5 items-center gap-2 rounded-xl bg-secondary-3 px-4 text-[15px] font-medium text-text-1"
                  >
                    <Calendar className="size-4 text-text-2" />
                    This Month
                  </button>
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-2">
                    Team
                  </p>
                  <div className="flex h-11 items-center rounded-xl bg-secondary-3 px-3">
                    <TinyAvatars />
                    <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e1e5ee] text-[11px] font-semibold text-[#5c6478]">
                      +4
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary-1"
              >
                <SlidersHorizontal className="size-4" />
                Clear Filters
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-4">
            <div>
              <ProjectColumnHeader
                title="To Do"
                count={4}
                dotClassName="h-2.5 w-2.5 rounded-full bg-[#d3cfdf]"
                countClassName="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#e8eaf0] px-2 text-[11px] font-semibold text-[#596176]"
              />

              <div className="space-y-4">
                <SimpleTaskCard
                  tag="Brand Identity"
                  tagClassName="rounded-lg bg-[#ecebff] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#463acb]"
                  title="Styleguide Revamp"
                  description="Update the typography scale and core color tokens for the V3 platform."
                  avatarSrc="/profile-img.jpg"
                  rightText="Oct 12"
                />

                <SimpleTaskCard
                  title="Social Assets"
                  description="Design LinkedIn and Instagram headers for the autumn campaign."
                  avatarSrc="/profile-avatar.jpg"
                  rightText="! Today"
                  rightTextClassName="text-[13px] font-semibold text-accent-2"
                />
              </div>
            </div>

            <div>
              <ProjectColumnHeader
                title="In Progress"
                count={3}
                dotClassName="h-2.5 w-2.5 rounded-full bg-[#6a7287]"
                countClassName="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#dfe4ff] px-2 text-[11px] font-semibold text-[#5c64ba]"
              />

              <ProgressTaskCard />
            </div>

            <div>
              <ProjectColumnHeader
                title="Review"
                count={1}
                dotClassName="h-2.5 w-2.5 rounded-full bg-[#4b3de0]"
                countClassName="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#e8e5ff] px-2 text-[11px] font-semibold text-[#6353df]"
              />

              <ReviewTaskCard />
            </div>

            <div>
              <ProjectColumnHeader
                title="Completed"
                count={8}
                dotClassName="h-2.5 w-2.5 rounded-full bg-[#57c79a]"
                countClassName="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#0d7a58] px-2 text-[11px] font-semibold text-white"
              />

              <SimpleTaskCard
                title="Q3 Report Design"
                titleClassName="text-[16px] font-semibold text-[#9ba2b3] line-through"
                description="Financial visualizations and yearly retrospective layout."
                avatarSrc="/profile-avatar.jpg"
                rightPillText="Done"
                rightPillClassName="rounded-full bg-[#dbf3e8] px-3 py-1 text-[13px] font-semibold text-[#0d7a58]"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
