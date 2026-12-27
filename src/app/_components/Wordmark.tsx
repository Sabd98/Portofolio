import Image from "next/image";
import Link from "next/link";
import { BaseInfo } from "@/common/data/profile";
import { cn } from "@/common/lib/utils";

type Props = {
  /** For the header: loads the logo early and hides the name when the row has no room for it. */
  isCompact?: boolean;
};

export const Wordmark = ({ isCompact }: Props) => (
  <Link
    href="/#home"
    className="flex w-fit items-center gap-3 rounded-full text-lg whitespace-nowrap italic lg:text-[1.3125rem]"
  >
    <Image
      src={BaseInfo.logo}
      alt=""
      width={46}
      height={46}
      preload={isCompact}
      className="size-[46px] object-contain"
    />
    <span className={cn(isCompact && "max-[23.75rem]:sr-only")}>{BaseInfo.name}</span>
  </Link>
);
