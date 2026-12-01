"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { toggleDarkMode } from "@/utils/darkmode";

export default function ThemeToggle() {
  return (
    <button type="button" onClick={toggleDarkMode} aria-label="Toggle color theme" title="Toggle color theme" className="flex shrink-0 items-center justify-center rounded-lg border border-divider bg-surface p-2 transition-colors duration-200 hover:bg-[var(--hover-bg)]">
      <FiSun size={18} aria-hidden="true" className="text-amber-400 light:hidden" />
      <FiMoon size={18} aria-hidden="true" className="hidden text-indigo-400 light:block" />
    </button>
  );
}