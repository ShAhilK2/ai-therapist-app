"use client";
import React from "react";
import { ImSun } from "react-icons/im";
import { FaRegMoon } from "react-icons/fa";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <ImSun className="h-4 w-4 rotate-0 scale-100 transition-100 dark:-rotate-90 dark:scale-0" />
      <FaRegMoon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};

export default ThemeToggle;
