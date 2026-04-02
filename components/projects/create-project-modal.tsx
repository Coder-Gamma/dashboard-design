"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ChevronDown, CircleX, X } from "lucide-react";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { teamMembers } from "@/lib/dashboard-data";
import { useProjectDialogStore } from "@/store/useProjectDialogStore";
import { useProjectStore } from "@/store/useProjectStore";

const clients = [
  "Zenith Branding",
  "Metropolis Global",
  "Northline Studio",
  "Architecture Portfolio",
];

const defaultSelectedMemberIds: string[] = ["alice", "marcus"];
const emptyMemberIds: string[] = [];

const schema = z.object({
  name: z.string().trim().min(3, "Project name must be at least 3 characters"),
  client: z.string().trim().min(1, "Client is required"),
  deadline: z
    .string()
    .trim()
    .min(1, "Deadline is required")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Enter a valid date"),
  budget: z
    .string()
    .trim()
    .min(1, "Budget is required")
    .refine((value) => Number(value) > 0, "Budget must be greater than 0"),
  teamMemberIds: z.array(z.string()).min(1, "Select at least one team member"),
});

type FormValues = z.infer<typeof schema>;

function FieldLabel({
  children,
  required = false,
}: {
  children: string;
  required?: boolean;
}) {
  return (
    <label className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.08em] text-text-2">
      {children}
      {required ? <span className="ml-1 text-accent-2">*</span> : null}
    </label>
  );
}

function AvatarById({ memberId }: { memberId: string }) {
  const src =
    memberId === "marcus" ? "/profile-img.jpg" : "/profile-avatar.jpg";

  return (
    <Avatar className="h-6 w-6">
      <AvatarImage src={src} alt="member" />
    </Avatar>
  );
}

export default function CreateProjectModal() {
  const isOpen = useProjectDialogStore((state) => state.isOpen);
  const close = useProjectDialogStore((state) => state.close);
  const addProject = useProjectStore((state) => state.addProject);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      client: "",
      deadline: "",
      budget: "",
      teamMemberIds: [...defaultSelectedMemberIds],
    },
  });

  const watchedMemberIds = useWatch({
    control: form.control,
    name: "teamMemberIds",
  });

  const selectedMemberIds = watchedMemberIds ?? emptyMemberIds;

  const selectedMembers = useMemo(
    () =>
      selectedMemberIds
        .map((id) => teamMembers.find((member) => member.id === id))
        .filter(Boolean),
    [selectedMemberIds],
  );

  const availableMembers = useMemo(
    () =>
      teamMembers.filter((member) => !selectedMemberIds.includes(member.id)),
    [selectedMemberIds],
  );

  const onSubmit = form.handleSubmit((values) => {
    addProject(values);
    form.reset({
      name: "",
      client: "",
      deadline: "",
      budget: "",
      teamMemberIds: [...defaultSelectedMemberIds],
    });
    close();
  });

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (open ? undefined : close())}>
      <DialogContent
        showCloseButton={false}
        className="w-[min(100%,860px)] max-w-none sm:max-w-none rounded-3xl border border-secondary-2 bg-secondary-1 p-8"
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-7 top-7 text-muted-1 hover:text-text-1"
          aria-label="Close"
        >
          <X className="size-7" />
        </button>

        <div>
          <DialogTitle className="text-[36px] font-bold leading-tight text-text-1">
            Create New Project
          </DialogTitle>
          <DialogDescription className="mt-2 text-[16px] text-text-2">
            Define the scope and select your creative team.
          </DialogDescription>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel required>Project Name</FieldLabel>
              <input
                {...form.register("name")}
                placeholder="e.g. Zenith Branding"
                className="h-12 w-full rounded-xl border border-secondary-2 bg-secondary-3 px-4 text-[15px] text-text-1 placeholder:text-text-3 outline-none"
              />
              {form.formState.errors.name ? (
                <p className="mt-1 text-[12px] font-medium text-accent-2">
                  {form.formState.errors.name.message}
                </p>
              ) : null}
            </div>

            <div>
              <FieldLabel required>Client</FieldLabel>
              <div className="relative">
                <select
                  {...form.register("client")}
                  className="h-12 w-full appearance-none rounded-xl border border-secondary-2 bg-secondary-3 px-4 text-[15px] text-text-1 outline-none"
                >
                  <option value="">Select client...</option>
                  {clients.map((client) => (
                    <option key={client} value={client}>
                      {client}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-1" />
              </div>
              {form.formState.errors.client ? (
                <p className="mt-1 text-[12px] font-medium text-accent-2">
                  {form.formState.errors.client.message}
                </p>
              ) : null}
            </div>

            <div>
              <FieldLabel required>Deadline</FieldLabel>
              <input
                type="date"
                {...form.register("deadline")}
                className="h-12 w-full rounded-xl border border-secondary-2 bg-secondary-3 px-4 text-[15px] text-text-1 outline-none"
              />
              {form.formState.errors.deadline ? (
                <p className="mt-1 text-[12px] font-medium text-accent-2">
                  {form.formState.errors.deadline.message}
                </p>
              ) : null}
            </div>

            <div>
              <FieldLabel>Budget (USD)</FieldLabel>
              <div className="relative">
                <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-muted-1">
                  $
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  {...form.register("budget")}
                  placeholder="0.00"
                  className="h-12 w-full rounded-xl border border-secondary-2 bg-secondary-3 pl-9 pr-4 text-[15px] text-text-1 placeholder:text-text-3 outline-none"
                />
              </div>
              {form.formState.errors.budget ? (
                <p className="mt-1 text-[12px] font-medium text-accent-2">
                  {form.formState.errors.budget.message}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <FieldLabel>Team Members</FieldLabel>
            <div className="rounded-xl border border-secondary-2 bg-secondary-3 p-3">
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedMembers.map((member) => {
                    if (!member) return null;

                    return (
                      <div
                        key={member.id}
                        className="flex h-11 items-center justify-between rounded-lg border border-secondary-2 bg-secondary-1 px-3 text-[14px] font-semibold text-text-1"
                      >
                        <span className="flex items-center gap-2">
                          <AvatarById memberId={member.id} />
                          {member.name}
                        </span>
                        <button
                          type="button"
                          className="text-muted-1"
                          onClick={() =>
                            form.setValue(
                              "teamMemberIds",
                              selectedMemberIds.filter(
                                (id) => id !== member.id,
                              ),
                              { shouldValidate: true },
                            )
                          }
                          aria-label={`Remove ${member.name}`}
                        >
                          <CircleX className="size-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="relative">
                  <select
                    value=""
                    onChange={(event) => {
                      const memberId = event.target.value;
                      if (!memberId) return;
                      form.setValue(
                        "teamMemberIds",
                        [...selectedMemberIds, memberId],
                        { shouldValidate: true },
                      );
                    }}
                    className="h-11 w-full appearance-none rounded-lg border border-secondary-2 bg-secondary-1 px-3 pr-8 text-[14px] text-text-2 outline-none"
                    disabled={availableMembers.length === 0}
                  >
                    <option value="">Add more...</option>
                    {availableMembers.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-1" />
                </div>
              </div>
            </div>
            {form.formState.errors.teamMemberIds ? (
              <p className="mt-1 text-[12px] font-medium text-accent-2">
                {form.formState.errors.teamMemberIds.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <button
              type="button"
              onClick={close}
              className="h-13 rounded-xl bg-secondary-2 text-[16px] font-semibold text-text-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-13 rounded-xl bg-linear-to-r from-[#3523ba] to-[#4a3ddd] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(67,56,202,0.35)]"
            >
              <span className="inline-flex items-center gap-2">
                <Check className="size-4" />
                Create Project
              </span>
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
