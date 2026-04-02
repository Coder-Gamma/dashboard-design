import { Ellipsis } from "lucide-react";

type ProjectColumnHeaderProps = {
  title: string;
  count: number;
  dotClassName: string;
  countClassName: string;
};

export default function ProjectColumnHeader({
  title,
  count,
  dotClassName,
  countClassName,
}: ProjectColumnHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className={dotClassName} />
        <h4 className="text-[16px] font-semibold text-text-1">{title}</h4>
        <span className={countClassName}>{count}</span>
      </div>
      <Ellipsis className="size-4 text-[#9097a7]" />
    </div>
  );
}
