import type { Metadata } from "next";
import { NotFoundMessage } from "./_components/NotFoundMessage";

export const metadata: Metadata = {
  title: "Page Not Found | Sabda's Portfolio",
};

export default function NotFound() {
  return <NotFoundMessage />;
}
