"use client";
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

          <Badge count={0} showZero>
            <Button
              type="text"
              shape="circle"
              icon={<ShoppingOutlined />}
            />
          </Badge>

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