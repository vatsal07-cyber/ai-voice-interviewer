
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mic2, LogOut, History, Plus } from "lucide-react";

export function Navbar() {
  const nav = useNavigate();
  const location = useLocation();

  function logout() {
    localStorage.removeItem("token");
    nav("/");
  }

  const isLoggedIn = !!localStorage.getItem("token");

  if (!isLoggedIn) return null;

  const isActive = (path: string) =>
    location.pathname === path;

  const navClass = (path: string) =>
    `flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm
    font-medium transition-colors hover:bg-white/5 hover:text-white ${
      isActive(path)
        ? "bg-violet-500/10 text-violet-300"
        : "text-zinc-400"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#09090d]/95 backdrop-blur-xl">
      <div className="container mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">

        {/* Brand */}
        <Link
          to="/history"
          aria-label="AI Voice Interviewer home"
          className="flex shrink-0 items-center gap-2 font-semibold text-white"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 text-white">
            <Mic2 size={17} />
          </div>

          <span className="hidden text-sm md:block">
            AI Voice Interviewer
          </span>
        </Link>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 sm:gap-3"
        >
          <Link
            to="/new"
            aria-label="New interview"
            aria-current={isActive("/new") ? "page" : undefined}
            title="New interview"
            className={navClass("/new")}
          >
            <Plus size={18} />

            <span className="hidden sm:inline">
              New Interview
            </span>

            <span className="text-xs sm:hidden">
              New
            </span>
          </Link>

          <Link
            to="/history"
            aria-label="Interview history"
            aria-current={isActive("/history") ? "page" : undefined}
            title="Interview history"
            className={navClass("/history")}
          >
            <History size={17} />

            <span className="text-xs sm:text-sm">
              History
            </span>
          </Link>
        </nav>

        {/* Sign out */}
        <button
          type="button"
          onClick={logout}
          aria-label="Sign out"
          title="Sign out"
          className="flex shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={16} />

          <span className="hidden sm:inline">
            Sign out
          </span>
        </button>
      </div>
    </header>
  );
}
