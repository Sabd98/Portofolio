"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BaseInfo } from "@/common/data/profile";
import { useActiveSection } from "../_hooks/useActiveSection";
import { DesktopNav } from "./DesktopNav";
import { LinkedInButton } from "./LinkedInButton";
import { LocaleToggle } from "./LocaleToggle";
import { MobileNav } from "./MobileNav";
import { HOME_IDS } from "./navLinks";
import { ThemeToggle } from "./ThemeToggle";

// Layer order: scroll-to-top 40, navbar 50, scroll progress 60, skip link 70, dialog and sheet 80.
export const Navbar = () => {
  const pathname = usePathname();
  const activeSectionId = useActiveSection(HOME_IDS, pathname === "/");

  return (
    // `layoutRoot` keeps the active pill from drifting when the page scrolls under this fixed bar.
    <motion.header layoutRoot className="fixed inset-x-0 top-5 z-50 px-5 md:px-8">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full border bg-card px-3">
        <Link href="/#home" className="flex size-[44px] shrink-0 items-center justify-center rounded-full">
          <Image src={BaseInfo.logo} alt={BaseInfo.name} width={42} height={41} preload />
        </Link>
        <DesktopNav pathname={pathname} activeSectionId={activeSectionId} />
        <div className="flex shrink-0 items-center gap-1">
          <LinkedInButton className="mr-1 hidden sm:inline-flex" />
          <LocaleToggle />
          <ThemeToggle />
          <MobileNav pathname={pathname} activeSectionId={activeSectionId} />
        </div>
      </div>
    </motion.header>
  );
};
