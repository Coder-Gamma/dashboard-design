import { MessageSquare } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import TinyAvatars from "@/components/projects/tiny-avatars";

type SimpleTaskCardProps = {
  title: string;
  description: string;
  avatarSrc: string;
  rightText?: string;
  rightTextClassName?: string;
  titleClassName?: string;
  tag?: string;
  tagClassName?: string;
  rightPillText?: string;
  rightPillClassName?: string;
};

export function SimpleTaskCard({
  title,
  description,
  avatarSrc,
  rightText,
  rightTextClassName = "text-[13px] font-semibold text-text-2",
  titleClassName = "text-[16px] font-semibold text-text-1",
  tag,
  tagClassName,
  rightPillText,
  rightPillClassName,
}: SimpleTaskCardProps) {
  return (
    <article className="rounded-2xl border border-secondary-2 bg-secondary-1 p-5">
      {tag ? <span className={tagClassName}>{tag}</span> : null}
      <h5 className={tag ? `mt-4 ${titleClassName}` : titleClassName}>
        {title}
      </h5>
      <p className="mt-2 text-[15px] leading-7 text-muted-1">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <Avatar className="h-7 w-7">
          <AvatarImage src={avatarSrc} alt="Owner" />
        </Avatar>
        {rightPillText ? (
          <span className={rightPillClassName}>{rightPillText}</span>
        ) : (
          <span className={rightTextClassName}>{rightText}</span>
        )}
      </div>
    </article>
  );
}

export function ProgressTaskCard() {
  return (
    <article className="rounded-2xl border border-secondary-2 border-l-4 border-l-[#6d748a] bg-secondary-1 p-5">
      <span className="rounded-lg bg-[#dde1ef] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#6f7890]">
        Dev Sync
      </span>
      <h5 className="mt-4 text-[16px] font-semibold text-text-1">
        Prototype Refinement
      </h5>
      <p className="mt-2 text-[15px] leading-7 text-muted-1">
        Implementing the high-fidelity motion transitions in Framer.
      </p>

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-[13px] font-semibold text-[#5e6479]">
          <span>Progress</span>
          <span>65%</span>
        </div>
        <div className="h-2 rounded-full bg-[#eaedf4]">
          <div className="h-2 w-[65%] rounded-full bg-[#6e748d]" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <TinyAvatars />
        <span className="inline-flex items-center gap-1 text-[13px] text-[#7c8498]">
          <MessageSquare className="size-3.5" />
          12
        </span>
      </div>
    </article>
  );
}

export function ReviewTaskCard() {
  return (
    <article className="overflow-hidden rounded-2xl border border-secondary-2 bg-secondary-1">
      <div className="h-38 bg-[linear-gradient(135deg,#242932,#13161d)] p-4 text-white/90">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">
          Design Review
        </p>
        <p className="mt-10 text-[18px] font-semibold">UI Concept</p>
      </div>
      <div className="p-5">
        <h5 className="text-[16px] font-semibold text-text-1">
          Onboarding Flow
        </h5>
        <p className="mt-2 text-[15px] leading-7 text-muted-1">
          Waiting for stakeholder feedback on the tiered pricing cards.
        </p>
        <div className="mt-4 flex items-center justify-between">
          <Avatar className="h-7 w-7">
            <AvatarImage src="/profile-img.jpg" alt="Owner" />
          </Avatar>
          <span className="text-[13px] font-semibold text-[#4b3de0]">
            Awaiting
          </span>
        </div>
      </div>
    </article>
  );
}
