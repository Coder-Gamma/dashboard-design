export type TeamMember = {
  id: "alice" | "marcus" | "sarah";
  name: string;
  role: string;
  initials: string;
  status: "active" | "away";
  avatarTone: "indigo" | "slate" | "rose";
};

export type ActivityActorId = TeamMember["id"] | "system";

export type ActivityItem = {
  id: string;
  actorId: ActivityActorId;
  message: string;
  accentText: string;
  suffix: string;
  time: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "alice",
    name: "Alice Cooper",
    role: "Product Designer",
    initials: "AC",
    status: "active",
    avatarTone: "indigo",
  },
  {
    id: "marcus",
    name: "Marcus T.",
    role: "Lead Developer",
    initials: "MT",
    status: "active",
    avatarTone: "slate",
  },
  {
    id: "sarah",
    name: "Sarah J.",
    role: "Copywriter",
    initials: "SJ",
    status: "away",
    avatarTone: "rose",
  },
];

export const recentActivities: ActivityItem[] = [
  {
    id: "a1",
    actorId: "alice",
    message: "updated the",
    accentText: "In Progress",
    suffix: "task in the Brand Refresh project.",
    time: "2 hours ago",
  },
  {
    id: "a2",
    actorId: "marcus",
    message: "uploaded 4 new assets to the",
    accentText: "Architecture Portfolio",
    suffix: "folder.",
    time: "5 hours ago",
  },
  {
    id: "a3",
    actorId: "system",
    message: "sent an invoice to",
    accentText: "Metropolis Global",
    suffix: "for $4,200.00.",
    time: "Yesterday at 4:32 PM",
  },
  {
    id: "a4",
    actorId: "sarah",
    message: "requested a review on",
    accentText: "Mobile App Prototype",
    suffix: ".",
    time: "Oct 24, 2023",
  },
];

export const teamById = Object.fromEntries(
  teamMembers.map((member) => [member.id, member]),
) as Record<TeamMember["id"], TeamMember>;
