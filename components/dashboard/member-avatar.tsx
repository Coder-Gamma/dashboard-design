import { CircleDollarSign, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TeamMember } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

type MemberAvatarProps = {
  member?: TeamMember;
  isSystem?: boolean;
};

export default function MemberAvatar({
  member,
  isSystem = false,
}: MemberAvatarProps) {
  const imageByMemberId: Record<TeamMember["id"], string> = {
    alice: "/profile-avatar.jpg",
    marcus: "/profile-img.jpg",
    sarah: "/profile-avatar.jpg",
  };

  const avatarSrc = isSystem
    ? "/profile-img.jpg"
    : member
      ? imageByMemberId[member.id]
      : undefined;

  if (isSystem) {
    return (
      <Avatar className="size-10 bg-[#d9f4e8]">
        <AvatarImage src={avatarSrc} alt="System avatar" />
        <AvatarFallback className="bg-[#d9f4e8] text-[#1f8a65]">
          <CircleDollarSign className="size-4" />
        </AvatarFallback>
      </Avatar>
    );
  }

  return (
    <Avatar className="size-10">
      <AvatarImage src={avatarSrc} alt={`${member?.name ?? "Member"} avatar`} />
      <AvatarFallback
        className={cn(
          "text-[12px] font-semibold",
          member?.avatarTone === "indigo" && "bg-[#e8e7ff] text-[#3f36d8]",
          member?.avatarTone === "slate" && "bg-[#e8edf5] text-[#3f4a63]",
          member?.avatarTone === "rose" && "bg-[#fde9ed] text-[#9b3553]",
        )}
      >
        {member?.initials ?? <UserRound className="size-4" />}
      </AvatarFallback>
    </Avatar>
  );
}
