import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
// 【新加】引入侧边购物车组件
import CartDrawer from "@/components/cart/CartDrawer"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy Globals | World Class B2B Wholesale Distribution",
  description: "Leading B2B distributor of international snacks, beverages and household goods.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-[#f8f9fa]`}
      >
        {/* 全局导航 */}
        <Navbar />

        {/* 页面主体 */}
        <main className="flex-grow">
          {children}
        </main>

        {/* 全局页脚 */}
        <Footer />

        {/* 【新加】全局购物车侧边栏 */}
        {/* 建议放在 body 最后，这样它的 z-index 层级更容易管理 */}
        <CartDrawer />
      </body>
    </html>
  );
}