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
            <Image 
              src="/img/logo.png" 
              alt="RedStore Logo" 
              width={125} 
              height={40} 
              priority
            />
          </Link>
        </div>
        
        <nav className="flex items-center gap-8">
          <ul className={`flex gap-6 font-medium transition-all ${isMenuOpen ? 'flex-col absolute top-20 right-0 bg-white w-full text-center py-4 shadow-md z-50' : 'hidden md:flex'}`}>
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/products" className="hover:text-primary">Products</Link></li>
            <li><Link href="/about" className="hover:text-primary">About</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link href="/account" className="hover:text-primary">Account</Link></li>
          </ul>
          
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 hover:text-primary transition-colors" />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </Link>
            
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
