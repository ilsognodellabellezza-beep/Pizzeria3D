import type { Metadata } from "next";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin Epic Pizza" }, robots: { index: false, follow: false }, manifest: "/admin.webmanifest" };

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-[#f3efe8]">{children}</div>;
}
