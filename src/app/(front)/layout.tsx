import SiteFrame from "@/components/SiteFrame";

export default function FrontLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteFrame>{children}</SiteFrame>;
}
