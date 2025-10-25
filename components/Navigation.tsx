"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, PenSquare } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export function Navigation() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
              <PenSquare className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold bg-primary bg-clip-text text-transparent">
                BlogVerse
              </span>
            </motion.div>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/home"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/home") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Explore
            </Link>
            <Link
              href="/profile"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/profile") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              My Blogs
            </Link>
            <Link
              href="/friends"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/friends") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Friends
            </Link>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 max-w-sm">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search blogs..."
                className="pl-8 bg-muted/50 border-none focus-visible:ring-primary"
              />
            </div>
          </div>

          <ThemeToggle />

          <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted">
            <User className="h-5 w-5" />
          </Button>

          <Link href="/editor">
            <Button
              size="sm"
              className="hidden md:flex items-center gap-2 bg-primary hover:opacity-90 transition-opacity"
            >
              <PenSquare className="h-4 w-4" />
              Write
            </Button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
