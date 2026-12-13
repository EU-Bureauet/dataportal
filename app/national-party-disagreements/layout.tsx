import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partiers interne uenighed",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
