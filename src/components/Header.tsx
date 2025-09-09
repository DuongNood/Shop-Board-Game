"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Image from "next/image";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3); // Mock cart count

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images.jpg" // đặt file logo.png trong thư mục /public
            alt="BoardGame Store Logo"
            width={32} // tương ứng h-8 w-8
            height={32}
            className="rounded-lg"
          />
          <span className="text-xl font-bold text-foreground">BoardGame Store</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium hover:text-coral transition-colors">
            Trang chủ
          </Link>
          <Link href="/products" className="text-sm font-medium hover:text-coral transition-colors">
            Sản phẩm
          </Link>
          <Link href="/categories" className="text-sm font-medium hover:text-coral transition-colors">
            Danh mục
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-coral transition-colors">
            Về chúng tôi
          </Link>
        </nav>

        {/* Search, Auth & Cart */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Tìm kiếm board game..."
                className="pl-10 w-64"
              />
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Đăng nhập</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/register">Đăng ký</Link>
            </Button>
          </div>

          <Button variant="outline" size="sm" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-coral">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Tìm kiếm..."
                  className="pl-10"
                />
              </div>
            </div>
            <Link href="/" className="block text-sm font-medium hover:text-coral transition-colors">
              Trang chủ
            </Link>
            <Link href="/products" className="block text-sm font-medium hover:text-coral transition-colors">
              Sản phẩm
            </Link>
            <Link href="/categories" className="block text-sm font-medium hover:text-coral transition-colors">
              Danh mục
            </Link>
            <Link href="/about" className="block text-sm font-medium hover:text-coral transition-colors">
              Về chúng tôi
            </Link>
            <div className="pt-4 border-t space-y-2">
              <Link href="/login" className="block text-sm font-medium hover:text-coral transition-colors">
                Đăng nhập
              </Link>
              <Link href="/register" className="block text-sm font-medium hover:text-coral transition-colors">
                Đăng ký
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;