"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import toast from "react-hot-toast";

import { auth } from "@/lib/firebase/config";

import {
  UserOutlined,
  ShoppingOutlined,
  HeartOutlined,
  SettingOutlined,
  LogoutOutlined,
  MailOutlined,
  GoogleOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

export default function AccountPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.replace("/signin");
        return;
      }

      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);

      toast.success("Signed out successfully.", {
        duration: 2500,
      });

      router.replace("/");
    } catch (error) {
      console.error("Sign out error:", error);

      toast.error("Unable to sign out. Please try again.");
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-neutral-50">
        <div className="flex flex-col items-center">

          <div className="h-10 w-10 animate-spin rounded-full border-4 border-neutral-200 border-t-green-500" />

          <p className="mt-4 text-sm font-semibold text-neutral-500">
            Loading account...
          </p>

        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const displayName =
    user.displayName ||
    user.email?.split("@")[0] ||
    "User";

  const userInitial =
    displayName.charAt(0).toUpperCase();

  const provider = user.providerData?.[0]?.providerId;

  const isGoogleUser =
    provider === "google.com";

  return (
    <main className="min-h-[calc(100vh-80px)] bg-neutral-50">

      {/* Header */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
            My Account
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl">
            Welcome, {displayName}
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Manage your account, orders and preferences.
          </p>

        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

          {/* Sidebar */}
          <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-3 shadow-sm">

            {/* Profile */}
            <div className="rounded-2xl bg-neutral-950 p-5 text-white">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-500 text-lg font-black text-neutral-950">
                  {userInitial}
                </div>

                <div className="min-w-0">

                  <p className="truncate text-sm font-black">
                    {displayName}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-neutral-400">
                    {user.email}
                  </p>

                </div>

              </div>

            </div>

            {/* Navigation */}
            <nav className="mt-3 space-y-1">

              <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-left text-sm font-bold text-neutral-950"
              >
                <UserOutlined className="text-green-600" />
                Profile
              </button>

              <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <ShoppingOutlined />
                My Orders
              </button>

              <button
                type="button"
                onClick={() => router.push("/wishlist")}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <HeartOutlined />
                Wishlist
              </button>

              <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <SettingOutlined />
                Settings
              </button>

              <div className="my-2 border-t border-neutral-100" />

              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-500 transition-colors hover:bg-red-50"
              >
                <LogoutOutlined />
                Sign Out
              </button>

            </nav>

          </aside>

          {/* Main */}
          <div className="space-y-6">

            {/* Profile Card */}
            <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">

              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">
                    Profile Information
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-neutral-950">
                    Personal Details
                  </h2>

                  <p className="mt-2 text-sm text-neutral-500">
                    Your account information associated with Sportiva.
                  </p>

                </div>

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-500 text-3xl font-black text-neutral-950 shadow-lg shadow-green-500/20">
                  {userInitial}
                </div>

              </div>

              {/* Details */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">

                  <div className="flex items-center gap-2 text-neutral-400">
                    <UserOutlined />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Name
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-bold text-neutral-950">
                    {displayName}
                  </p>

                </div>

                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">

                  <div className="flex items-center gap-2 text-neutral-400">
                    <MailOutlined />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Email
                    </span>
                  </div>

                  <p className="mt-2 truncate text-sm font-bold text-neutral-950">
                    {user.email}
                  </p>

                </div>

                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">

                  <div className="flex items-center gap-2 text-neutral-400">
                    {isGoogleUser ? (
                      <GoogleOutlined />
                    ) : (
                      <UserOutlined />
                    )}

                    <span className="text-xs font-bold uppercase tracking-wider">
                      Sign-in Method
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-bold text-neutral-950">
                    {isGoogleUser
                      ? "Google Account"
                      : "Email & Password"}
                  </p>

                </div>

                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">

                  <div className="flex items-center gap-2 text-neutral-400">
                    <UserOutlined />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Account Status
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">

                    <span className="h-2 w-2 rounded-full bg-green-500" />

                    <span className="text-sm font-bold text-green-600">
                      Active
                    </span>

                  </div>

                </div>

              </div>

            </section>

            {/* Quick Actions */}
            <section>

              <div className="mb-4">

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">
                  Quick Access
                </p>

                <h2 className="mt-1 text-xl font-black text-neutral-950">
                  Manage Your Account
                </h2>

              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                {/* Orders */}
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-between rounded-3xl border border-neutral-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-950 hover:shadow-xl"
                >
                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 transition-colors group-hover:bg-green-500">
                      <ShoppingOutlined className="text-lg" />
                    </div>

                    <div>
                      <h3 className="text-sm font-black text-neutral-950">
                        My Orders
                      </h3>

                      <p className="mt-1 text-xs text-neutral-500">
                        Track your purchases
                      </p>
                    </div>

                  </div>

                  <ArrowRightOutlined className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-950" />

                </button>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => router.push("/wishlist")}
                  className="group flex cursor-pointer items-center justify-between rounded-3xl border border-neutral-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-950 hover:shadow-xl"
                >
                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 transition-colors group-hover:bg-green-500">
                      <HeartOutlined className="text-lg" />
                    </div>

                    <div>
                      <h3 className="text-sm font-black text-neutral-950">
                        Wishlist
                      </h3>

                      <p className="mt-1 text-xs text-neutral-500">
                        View saved products
                      </p>
                    </div>

                  </div>

                  <ArrowRightOutlined className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-950" />

                </button>

              </div>

            </section>

          </div>

        </div>

      </section>

    </main>
  );
}