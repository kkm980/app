import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectTheme } from "@/store/themeSlice";

export default function ThemeManager() {
  const mode = useSelector(selectTheme);
  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [mode]);
  return null;
}
