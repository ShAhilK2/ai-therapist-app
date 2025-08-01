"use client";
import Link from "next/link";
import React, { useState } from "react";
import { GiWaveSurfer } from "react-icons/gi";
import SignInButton from "../auth/sign-in-button";
import ThemeToggle from "./theme-toggle";
import { Button } from "../ui/button";
import { TfiMenu } from "react-icons/tfi";
import { CgClose } from "react-icons/cg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    {
      label: "Features",
      href: "/features",
    },
    {
      label: "About Aura",
      href: "/about",
    },
  ];
  return (
    <div className="w-full fixed top-0 z-50  bg-background/95 backdrop-blur">
      <div className="absolute inset-0   border border-b border-primary/10"></div>
      <header className="relative max-w-6xl mx-auto px-4 ">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-2 transition-opacity hover:opacity-80 "
          >
            <GiWaveSurfer className="w-7 h-8 animate-pulse text-primary" />
            <div className="flex flex-col">
              <span className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 text-transparent bg-clip-text">
                Aura3.0
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-2  text-sm font-medium text-muted-background text-primary hover:text-primary/80 transition-colors relative group"
                  >
                    {item.label}
                    <span
                      className="absolute bottom-0 left-0 w-full h-0.5  bg-primary scale-x-0 group-hover:scale-x-100
                  transition-transform duration-200 origin-left"
                    />
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <SignInButton />
              <Button
                size="icon"
                variant="ghost"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <CgClose /> : <TfiMenu />}
              </Button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden border border-t border-primary/10">
            <nav className="flex flex-col space-y-1 py-4">
              {navItems.map((item) => {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-3  text-sm font-medium text-muted-background hover:text-foreground
                        hover:bg-primary/5 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                    <span
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100
                  transition-transform duration-200 origin-left"
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header;
