import { Button } from "@/common/ui/button";

type Props = {
  /** Accessible name of the group. */
  label: string;
  options: Array<{ value: string; label: string }>;
  selected: string[];
  onToggle: (value: string) => void;
};

export const FilterPills = ({ label, options, selected, onToggle }: Props) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((option) => (
      <Button
        key={option.value}
        variant="toggle"
        size="pill"
        aria-pressed={selected.includes(option.value)}
        onClick={() => onToggle(option.value)}
      >
        {option.label}
      </Button>
    ))}
  </div>
);
