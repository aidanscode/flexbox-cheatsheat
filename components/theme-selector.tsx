"use client";

import { useEffect, useState } from "react";
import MoonIcon from "./icons/moon";
import SunIcon from "./icons/sun";
import { Button } from "@/components/ui/button";

export default function ThemeSelector() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const cachedMode = localStorage.getItem("theme");
    if (cachedMode === "light" || cachedMode === "dark") {
      setIsDark(cachedMode === "dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <Button variant="ghost" onClick={() => setIsDark(!isDark)}>
      {isDark ? (
        <SunIcon className="size-6" />
      ) : (
        <MoonIcon className="size-6" />
      )}
    </Button>
  );
}
