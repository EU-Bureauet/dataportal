import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tjek MEP'er",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
