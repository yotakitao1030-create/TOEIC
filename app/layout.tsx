import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TOEIC Practice",
  description: "A simple TOEIC vocabulary quiz",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
