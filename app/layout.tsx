import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wolaita Liqa School | Wolaita Sodo, Ethiopia",
  description: "Wolaita Liqa School is a welcoming learning community in Wolaita Sodo, Ethiopia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
