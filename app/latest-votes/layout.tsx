import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seneste afstemninger",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
