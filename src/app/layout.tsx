import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FarmX – Quản lý Vùng trồng Liên kết",
  description: "Hệ thống quản lý vùng trồng, hợp tác xã, nông hộ và chuỗi thu mua nông sản FarmX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
