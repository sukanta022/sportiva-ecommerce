"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { auth } from "@/lib/firebase/config";

import {
  SearchOutlined,
  UserOutlined,
  HeartOutlined,
  ShoppingOutlined,
  MenuOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";

import { Button } from "antd";
import Link from "next/link";

export default function Navbar() {
  const { cartCount } = useCart();

  const router = useRouter();

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);

  // Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sign out
  const handleSignOut = async () => {
    try {
      await signOut(auth);

      setShowProfile(false);

      toast.success("Signed out successfully.", {
        duration: 2500,
      });

      router.push("/");
    } catch (error) {
      console.error("Sign out error:", error);

      toast.error("Unable to sign out. Please try again.");
    }
  };

  // User display name
  const displayName =
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "User";

  // User initial
  const userInitial =
    displayName?.charAt(0)?.toUpperCase() || "U";

  const { wishlistCount } = useWishlist();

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

          {/* Search */}
          <Button
            type="text"
            shape="circle"
            icon={<SearchOutlined />}
          />

          {/* User */}
          {!authLoading && (
            <div className="relative">

              <button
                type="button"
                aria-label="User account"
                onClick={() => setShowProfile((current) => !current)}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 ${user
                    ? "bg-green-500 text-neutral-950 hover:bg-green-400"
                    : "hover:bg-neutral-100"
                  }`}
              >
                {user ? (
                  <span className="text-sm font-black">
                    {userInitial}
                  </span>
                ) : (
                  <UserOutlined />
                )}
              </button>

              {/* Profile Dropdown */}
              {showProfile && (
                <>
                  {/* Overlay */}
                  <button
                    type="button"
                    aria-label="Close account menu"
                    onClick={() => setShowProfile(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-950/10">

                    {user ? (
                      <>
                        {/* User Info */}
                        <div className="border-b border-neutral-100 px-5 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-500 text-sm font-black text-neutral-950">
                              {userInitial}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-black text-neutral-950">
                                {displayName}
                              </p>

                              <p className="mt-0.5 truncate text-xs text-neutral-400">
                                {user.email}
                              </p>
                            </div>

                          </div>

                        </div>

                        {/* Menu */}
                        <div className="p-2">

                          <Link
                            href="/account"
                            onClick={() => setShowProfile(false)}
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                          >
                            <SettingOutlined />

                            <span>
                              My Account
                            </span>
                          </Link>

                          {/* Sign Out */}
                          <button
                            type="button"
                            onClick={handleSignOut}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-500 transition-colors hover:bg-red-50"
                          >
                            <LogoutOutlined />

                            <span>
                              Sign Out
                            </span>
                          </button>

                        </div>
                      </>
                    ) : (
                      <>
                        {/* Logged Out */}
                        <div className="px-5 py-4">

                          <p className="text-sm font-black text-neutral-950">
                            Welcome to Sportiva
                          </p>

                          <p className="mt-1 text-xs leading-5 text-neutral-500">
                            Sign in to manage your account,
                            orders and wishlist.
                          </p>

                        </div>

                        <div className="border-t border-neutral-100 p-3">

                          <Link
                            href="/signin"
                            onClick={() => setShowProfile(false)}
                            className="flex h-10 items-center justify-center rounded-xl bg-neutral-950 text-sm font-bold text-white transition-all hover:bg-green-500 hover:text-neutral-950"
                          >
                            Sign In
                          </Link>

                          <Link
                            href="/signup"
                            onClick={() => setShowProfile(false)}
                            className="mt-2 flex h-10 items-center justify-center rounded-xl border border-neutral-200 text-sm font-bold text-neutral-950 transition-all hover:border-green-500 hover:bg-green-50"
                          >
                            Create Account
                          </Link>

                        </div>
                      </>
                    )}

                  </div>
                </>
              )}

            </div>
          )}

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-neutral-100"
          >
            <HeartOutlined />

            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-500 px-1 text-[10px] font-black text-neutral-950">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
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

          {/* Mobile Menu */}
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