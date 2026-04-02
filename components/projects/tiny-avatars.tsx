import { Avatar, AvatarImage } from "@/components/ui/avatar";

type TinyAvatarsProps = {
  overlap?: boolean;
  sizeClassName?: string;
};

export default function TinyAvatars({
  overlap = true,
  sizeClassName = "h-7 w-7",
}: TinyAvatarsProps) {
  const overlapClass = overlap ? "-ml-2" : "";

  return (
    <div className="flex items-center gap-1.5">
      <Avatar className={`${sizeClassName} ring-2 ring-white`}>
        <AvatarImage src="/profile-avatar.jpg" alt="Alice" />
      </Avatar>
      <Avatar className={`${overlapClass} ${sizeClassName} ring-2 ring-white`}>
        <AvatarImage src="/profile-img.jpg" alt="Marcus" />
      </Avatar>
      <Avatar className={`${overlapClass} ${sizeClassName} ring-2 ring-white`}>
        <AvatarImage src="/profile-avatar.jpg" alt="Sarah" />
      </Avatar>
    </div>
  );
}
