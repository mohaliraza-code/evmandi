import type { Metadata } from "next";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="hdr"><div className="wrap"><Logo /><span className="badge gray" style={{ marginLeft: "auto" }}>Admin</span></div></header>
      <main><div className="wrap admin">{children}</div></main>
    </>
  );
}
