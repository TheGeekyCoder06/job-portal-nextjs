"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  TextAlignJustify,
  UserRound,
  Home,
  LogIn,
  UserPlus,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

export default function Header() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Home", href: "/", icon: Home, show: true },
    { label: "Login", href: "/sign-in", icon: LogIn, show: true },
    { label: "Register", href: "/sign-up", icon: UserPlus, show: true },
  ];

  return (
    <header className="flex items-center justify-between h-16 w-full border-b bg-white/90 backdrop-blur-md px-6 shadow-sm sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        
        {/* Mobile Menu Button */}
        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-zinc-200 transition"
            >
              <TextAlignJustify className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          {/* Mobile Drawer Menu */}
          <SheetContent
            side="left"
            className="w-72 p-6 bg-white border-r shadow-lg transition-transform duration-300 data-[state=open]:animate-slideIn data-[state=closed]:animate-slideOut"
          >
            <div className="flex flex-col space-y-6 mt-8">
              <h2 className="text-2xl font-semibold tracking-tight">Menu</h2>

              <nav className="flex flex-col space-y-1">
                {menuItems
                  .filter((item) => item.show)
                  .map((item) => {
                    const Icon = item.icon;
                    return (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={clsx(
                            "flex items-center gap-3 px-4 py-3 rounded-lg text-lg font-medium hover:bg-zinc-100 transition",
                            pathname === item.href && "bg-black text-white hover:bg-black"
                          )}
                        >
                          {/* Icons visible only on mobile */}
                          <Icon className="h-5 w-5 lg:hidden" />
                          {item.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight">
          JOBSCO
        </Link>
      </div>

      {/* Desktop Navbar */}
      <nav className="hidden lg:flex items-center space-x-6">
        {menuItems
          .filter((item) => item.show)
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "text-lg font-medium hover:text-black/60 transition",
                pathname === item.href &&
                  "font-bold underline underline-offset-4"
              )}
            >
              {item.label}
            </Link>
          ))}
      </nav>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        <Button
          variant="outline"
          className="rounded-full px-4 hover:bg-zinc-100 transition"
        >
          Sign In
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-zinc-200 transition"
        >
          <UserRound className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
