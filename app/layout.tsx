import type { Metadata } from "next";
import "./globals.css";
import MotionShell from "@/components/MotionShell";

export const metadata: Metadata = {
  title: "Trình Phương Anh | Portfolio Công nghệ số & AI",
  description: "Portfolio học tập của Trình Phương Anh, sinh viên Khoa Ngôn ngữ và Văn hóa Đức, ULIS - VNU.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <MotionShell />
        {children}
      </body>
    </html>
  );
}
