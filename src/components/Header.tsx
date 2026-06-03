"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="container">
      <div className="flex items-center justify-between py-5">
        <div className="logo">
          <Link href="/">
            <h1 className="text-2xl font-black italic tracking-tighter text-gray-900">
              VOGUE<span className="text-primary">VAULT</span>
            </h1>
          </Link>
        </div>
        
        <nav className="flex items-center gap-8">
          <ul className={`flex gap-6 font-medium transition-all ${isMenuOpen ? 'flex-col absolute top-20 left-0 bg-white w-full text-center py-8 shadow-2xl z-50' : 'hidden md:flex'}`}>
            <li><Link href="/" className="hover:text-primary transition-colors">Collection</Link></li>
            <li><Link href="/products" className="hover:text-primary transition-colors">Shop All</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Support</Link></li>
            <li><Link href="/account" className="hover:text-primary transition-colors">Profile</Link></li>
          </ul>
          
          <div className="flex items-center gap-6">
            <Link href="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 group-hover:text-primary transition-colors" />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">0</span>
            </Link>
            
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
