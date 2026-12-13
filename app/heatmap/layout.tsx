import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enighed mellem politiske grupper",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
