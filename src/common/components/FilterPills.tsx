import { cn } from "@/common/lib/utils";
import { Button } from "@/common/ui/button";

type Props = {
  /** Accessible name of the group. */
  label: string;
  options: Array<{ value: string; label: string }>;
  selected: string[];
  onToggle: (value: string) => void;
  className?: string;
  /** Extra controls after the pills, such as a "+N More" button. */
  children?: React.ReactNode;
};

export const FilterPills = ({ label, options, selected, onToggle, className, children }: Props) => (
  <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
    {options.map((option) => (
      <Button
        key={option.value}
        variant="toggle"
        aria-pressed={selected.includes(option.value)}
        onClick={() => onToggle(option.value)}
      >
        {option.label}
      </Button>
    ))}
    {children}
  </div>
);
