"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";

export default function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <div className="flex gap-2">
      <button onClick={() => setTheme("light")}>
        <Sun size={18} />
      </button>

      <button onClick={() => setTheme("dark")}>
        <Moon size={18} />
      </button>

      <button onClick={() => setTheme("system")}>
        <Monitor size={18} />
      </button>
    </div>
  );
}