import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectTheme, toggleTheme } from "@/store/themeSlice";
import { motion } from "framer-motion";
import { Sun, Moon, Feather, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const mode = useSelector(selectTheme);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
      data-testid="app-navbar"
    >
      <div className="glass-toolbar flex items-center gap-2 px-4 py-2 w-full max-w-3xl">
        <Link
          to="/"
          className="flex items-center gap-2 px-2 py-1 group"
          data-testid="brand-link"
        >
          <Feather className="w-5 h-5 text-primary transition-transform group-hover:-rotate-12" />
          <span className="font-display font-bold text-lg tracking-tight">
            Prism
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-1 ml-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-full text-sm transition-colors ${
                isActive
                  ? "bg-foreground/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`
            }
            data-testid="nav-feed"
          >
            Feed
          </NavLink>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => dispatch(toggleTheme())}
            className="rounded-full hover:scale-95 transition-transform"
            aria-label="Toggle theme"
            data-testid="theme-toggle-btn"
          >
            {mode === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>
          <Button
            onClick={() => navigate("/editor")}
            className="rounded-full gap-2 hover:scale-[0.98] transition-transform"
            data-testid="new-post-btn"
          >
            <PenLine className="w-4 h-4" />
            <span className="hidden sm:inline">Write</span>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
