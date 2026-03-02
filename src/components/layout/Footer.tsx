// src/components/layout/Footer.tsx
import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* 上半部分：多列导航 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-blue-800 pb-12">
          
          {/* 第一列：品牌与介绍 */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tighter">HAPPY GLOBALS</h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              Leading wholesale distributor of international groceries, beverages, and household essentials. 
              Providing world-class B2B solutions since 1994.
            </p>
            <div className="flex gap-4">
              <Facebook className="cursor-pointer hover:text-[#ffcc00]" size={20} />
              <Twitter className="cursor-pointer hover:text-[#ffcc00]" size={20} />
              <Instagram className="cursor-pointer hover:text-[#ffcc00]" size={20} />
              <Linkedin className="cursor-pointer hover:text-[#ffcc00]" size={20} />
            </div>
          </div>

          {/* 第二列：快速链接 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-[#ffcc00]">Quick Links</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li><Link href="/shop" className="hover:text-white transition-colors uppercase">Shop All</Link></li>
              <li><Link href="/new-arrivals" className="hover:text-white transition-colors uppercase">New Arrivals</Link></li>
              <li><Link href="/clearance" className="hover:text-white transition-colors uppercase">Clearance</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors uppercase">About Us</Link></li>
            </ul>
          </div>

          {/* 第三列：客户服务 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-[#ffcc00]">Customer Service</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li><Link href="/contact" className="hover:text-white transition-colors uppercase">Contact Us</Link></li>
              <li><Link href="/shipping" className="hover:text-white transition-colors uppercase">Shipping Policy</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors uppercase">Returns & Refunds</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors uppercase">FAQs</Link></li>
            </ul>
          </div>

          {/* 第四列：联系信息 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-[#ffcc00]">Contact Info</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#ffcc00] shrink-0" size={18} />
                <span>123 Global Trade Blvd, Industrial Zone, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#ffcc00] shrink-0" size={18} />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#ffcc00] shrink-0" size={18} />
                <span>sales@happyglobals.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 下半部分：版权与法律 */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-300">
          <p>© {new Date().getFullYear()} Happy Globals Distribution. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-blue-400">POWERED BY</span>
            <span className="font-bold text-white tracking-widest text-xs italic">NETSUITE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}