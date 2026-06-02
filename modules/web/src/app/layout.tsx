import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sokratic Interview",
  description: "Web client",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
