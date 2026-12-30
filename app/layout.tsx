import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jeeya Maharjan | Cloud Engineering Student",
  description:
    "Meet Jeeya Maharjan, an LBEF student, class representative, and enthusiastic learner exploring AWS and cloud computing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
