"use client";
import { useCart } from "@/context/CartContext";
import {
  SearchOutlined,
  UserOutlined,
  HeartOutlined,
  ShoppingOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { Button, Badge } from "antd";
import Link from "next/link";

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <header className="navbar">
      <div className="container navbar-inner">

        {/* Logo */}
        <Link href="/" className="logo">
          SPORTIVA
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <Link href="/category/football">Football</Link>
          <Link href="/category/cricket">Cricket</Link>
          <Link href="/category/running">Running</Link>
          <Link href="/category/fitness">Fitness</Link>
        </nav>

        {/* Actions */}
        <div className="navbar-actions">

          <Button
            type="text"
            shape="circle"
            icon={<SearchOutlined />}
          />

          <Button
            type="text"
            shape="circle"
            icon={<UserOutlined />}
          />

          <Button
            type="text"
            shape="circle"
            icon={<HeartOutlined />}
          />

          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-neutral-100"
          >
            <ShoppingOutlined />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-500 px-1 text-[10px] font-black text-neutral-950">
                {cartCount}
              </span>
            )}
          </Link>

          <Button
            className="mobile-menu"
            type="text"
            shape="circle"
            icon={<MenuOutlined />}
          />

        </div>
      </div>
    </header>
  );
}