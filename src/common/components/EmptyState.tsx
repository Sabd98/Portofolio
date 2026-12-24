import { FaFolderOpen } from "react-icons/fa";
import { Button } from "@/common/ui/button";

type Props = { title: string; body: string; actionLabel: string; onAction: () => void };

export const EmptyState = ({ title, body, actionLabel, onAction }: Props) => (
  <div
    role="status"
    className="flex flex-col items-center gap-3 rounded-card border border-dashed border-input px-6 py-16 text-center"
  >
    <FaFolderOpen aria-hidden className="size-9 text-muted-foreground" />
    <p className="text-title">{title}</p>
    <p className="text-muted-foreground">{body}</p>
    <Button onClick={onAction} className="mt-2">
      {actionLabel}
    </Button>
  </div>
);
