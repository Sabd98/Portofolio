import { parseTechstacks } from "@/common/lib/techstack";
import { cn } from "@/common/lib/utils";

type Props = { techstacks: string; chipClassName?: string };

export const TechStackList = ({ techstacks, chipClassName }: Props) => (
  <ul className="flex flex-wrap gap-1.5">
    {parseTechstacks(techstacks).map((name) => (
      <li key={name} className={cn("rounded-full bg-muted px-2.75 py-1 text-xs", chipClassName)}>
        {name}
      </li>
    ))}
  </ul>
);
