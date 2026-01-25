import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X, Gamepad2, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/scripts", label: "Scripts" },
  { href: "/games", label: "Free Steam Games" },
  { href: "/showcase", label: "Showcase" },
  { href: "/updates", label: "Updates" },
  { href: "/executors", label: "Executors" },
  { href: "/socials", label: "Socials" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-800 shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
                <Gamepad2 className="h-6 w-6 text-white" />
                <div className="absolute inset-0 rounded-xl bg-white/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white group-hover:text-glow transition-all">
                MOONKK
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-1">
              {links.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link key={link.href} href={link.href}>
                    <div className={cn(
                      "relative cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:text-white",
                      isActive ? "text-white" : "text-gray-400"
                    )}>
                      {isActive && (
                        <motion.div
                          layoutId="navbar-indicator"
                          className="absolute inset-0 rounded-lg bg-white/5 border border-white/10"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </div>
                  </Link>
                );
              })}
              
              <Link href="/admin">
                <div className={cn(
                  "relative cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:text-white flex items-center gap-2",
                  location.startsWith("/admin") ? "text-white" : "text-gray-400"
                )}>
                  {location.startsWith("/admin") && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 rounded-lg bg-white/5 border border-white/10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <User className="h-4 w-4 relative z-10" />
                  <span className="relative z-10">Admin</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="overflow-hidden md:hidden bg-black/90 backdrop-blur-xl border-b border-white/5"
      >
        <div className="space-y-1 px-2 pb-3 pt-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                onClick={() => setIsOpen(false)}
                className={cn(
                  "cursor-pointer block rounded-md px-3 py-2 text-base font-medium transition-colors",
                  location === link.href
                    ? "bg-primary/20 text-white shadow-[0_0_20px_-5px_rgba(147,51,234,0.5)]"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {link.label}
              </div>
            </Link>
          ))}
          <Link href="/admin">
            <div
              onClick={() => setIsOpen(false)}
              className={cn(
                "cursor-pointer block rounded-md px-3 py-2 text-base font-medium transition-colors flex items-center gap-2",
                location.startsWith("/admin")
                  ? "bg-primary/20 text-white shadow-[0_0_20px_-5px_rgba(147,51,234,0.5)]"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <User className="h-4 w-4" />
              Admin
            </div>
          </Link>
        </div>
      </motion.div>
    </nav>
  );
}
