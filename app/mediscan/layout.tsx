import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mediscan | AI Plant Health Detector",
  description: "Detect plant diseases instantly using AI.",
};

export default function MediscanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
