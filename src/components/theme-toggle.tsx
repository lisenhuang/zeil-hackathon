'use client';

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const storedPreference = window.localStorage.getItem("zeil-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialIsDark = storedPreference
      ? storedPreference === "dark"
      : prefersDark;

    setIsDark(initialIsDark);
    document.documentElement.classList.toggle("dark", initialIsDark);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof window === "undefined") {
      return;
    }

    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("zeil-theme", isDark ? "dark" : "light");
  }, [isDark, mounted]);

  const handleToggle = () => setIsDark((current) => !current);

  return (
    <Button
      aria-label={isDark ? "Activate light mode" : "Activate dark mode"}
      onClick={handleToggle}
      size="icon"
      variant="outline"
      className="relative"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
