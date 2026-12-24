import { contactInfo, mailtoUrl } from "@/common/data/contact";
import { cn } from "@/common/lib/utils";

const [user, domain] = contactInfo.email.split("@");

export const EmailLink = ({ className }: { className?: string }) => (
  <a
    href={mailtoUrl}
    className={cn("inline-block py-1 text-h3 wrap-anywhere underline-offset-4 hover:underline", className)}
  >
    {/* On narrow screens the address breaks at the @ sign. */}
    {user}@<wbr />
    {domain}
  </a>
);
