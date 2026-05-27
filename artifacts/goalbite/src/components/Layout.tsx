import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { useAdmin } from "@/contexts/AdminContext";
import {
  LayoutDashboard,
  Salad,
  TrendingUp,
  User,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Sun,
  Moon,
  Crown,
  Shield,
  AlertTriangle,
  Info,
  CheckCircle2,
  Megaphone,
} from "lucide-react";
import logo from "@/assets/branding/goalbite-logo.png";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/diet-planner", label: "Diet Planner", icon: Salad },
  { path: "/progress", label: "Progress", icon: TrendingUp },
  { path: "/profile", label: "Profile", icon: User },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [upgLoading, setUpgLoading] = useState(false);
  const [location] = useLocation();
  const { user, profile, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { isPremium, openCheckout } = useSubscription();
  const { config, isAdmin } = useAdmin();

  async function handleUpgrade() {
    setUpgLoading(true);
    try { await openCheckout(); } catch { } finally { setUpgLoading(false); }
  }

  const bannerIcons = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle2,
  };
  const bannerColors = {
    info: isDark ? "bg-blue-900/40 border-blue-700/40 text-blue-200" : "bg-blue-50 border-blue-200 text-blue-800",
    warning: isDark ? "bg-yellow-900/40 border-yellow-700/40 text-yellow-200" : "bg-yellow-50 border-yellow-200 text-yellow-800",
    success: isDark ? "bg-emerald-900/40 border-emerald-700/40 text-emerald-200" : "bg-emerald-50 border-emerald-200 text-emerald-800",
  };

  if (config.app.maintenanceMode && !isAdmin) {
    return (
      <div className={`min-h-screen flex items-center justify-center font-sans ${isDark ? "bg-[#0B1120] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
        <div className="text-center max-w-sm px-6">
          <div className="w-16 h-16 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-yellow-500" />
          </div>
          <h1 className="text-2xl font-extrabold mb-3">Under Maintenance</h1>
          <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {config.app.maintenanceMessage || "GoalBite is temporarily down for updates. We'll be back shortly!"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex font-sans transition-colors duration-300 ${isDark ? "bg-[#0B1120] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 backdrop-blur-sm z-20 lg:hidden ${isDark ? "bg-slate-900/60" : "bg-slate-900/20"}`}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed top-0 left-0 h-full w-64 z-30 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col shadow-sm
          ${isDark ? "bg-[#1E293B] border-r border-slate-700/50" : "bg-white border-r border-slate-200"}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className={`p-6 flex items-center gap-3 border-b ${isDark ? "border-slate-700/50" : "border-slate-100"}`}>
          <img src={logo} alt="GoalBite" className="w-10 h-10 rounded-xl object-cover shadow-md" />
          <p className={`font-bold text-lg tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>GoalBite</p>
        </div>

        <div className={`p-4 border-b ${isDark ? "border-slate-700/50" : "border-slate-100"}`}>
          <div className="flex items-center gap-3 px-2 py-2">
            <div className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm font-bold
              ${isDark ? "bg-emerald-900/30 border-emerald-700/40 text-emerald-400" : "bg-emerald-100 border-emerald-200 text-emerald-700"}`}>
              {(profile?.name || user?.displayName || user?.email || "U")[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-semibold truncate ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                {profile?.name || user?.displayName || "User"}
              </p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location === path || location.startsWith(path);
            return (
              <Link
                key={path}
                href={path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                  ${active
                    ? isDark
                      ? "bg-emerald-900/25 text-emerald-400 border border-emerald-700/30"
                      : "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100/50"
                    : isDark
                      ? "text-slate-400 hover:text-slate-100 hover:bg-slate-700/40"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
              >
                <Icon className={`w-4 h-4 transition-colors
                  ${active
                    ? "text-emerald-500"
                    : isDark ? "text-slate-500 group-hover:text-emerald-400" : "text-slate-400 group-hover:text-emerald-500"
                  }`} />
                {label}
                {active && <ChevronRight className="w-3.5 h-3.5 ml-auto text-emerald-500 opacity-60" />}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${location.startsWith("/admin")
                  ? isDark ? "bg-emerald-900/25 text-emerald-400 border border-emerald-700/30" : "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100/50"
                  : isDark ? "text-slate-400 hover:text-slate-100 hover:bg-slate-700/40" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
            >
              <Shield className={`w-4 h-4 ${location.startsWith("/admin") ? "text-emerald-500" : isDark ? "text-slate-500 group-hover:text-emerald-400" : "text-slate-400 group-hover:text-emerald-500"}`} />
              Admin Panel
              {location.startsWith("/admin") && <ChevronRight className="w-3.5 h-3.5 ml-auto text-emerald-500 opacity-60" />}
            </Link>
          )}
        </nav>

        <div className={`p-4 border-t space-y-2 ${isDark ? "border-slate-700/50" : "border-slate-100"}`}>
          {!isPremium && (
            <button
              onClick={handleUpgrade}
              disabled={upgLoading}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 text-white transition-all shadow-md shadow-emerald-500/20"
            >
              {upgLoading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Crown className="w-4 h-4" />
              )}
              <span className="flex-1 text-left">Upgrade to Premium</span>
              <span className="text-xs font-semibold opacity-80">₹{config.subscription.premiumPriceINR}/mo</span>
            </button>
          )}
          {isPremium && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <Crown className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">Premium Active</span>
            </div>
          )}
          <button
            onClick={logout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
              ${isDark ? "text-slate-400 hover:bg-red-900/20 hover:text-red-400" : "text-slate-600 hover:bg-red-50 hover:text-red-600"}`}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className={`sticky top-0 z-10 backdrop-blur-xl border-b px-4 lg:px-8 h-16 flex items-center gap-4 shadow-sm
          ${isDark ? "bg-[#0B1120]/90 border-slate-700/50" : "bg-white/80 border-slate-200"}`}>
          <button
            onClick={() => setSidebarOpen(true)}
            className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition
              ${isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-300" : "bg-slate-100 hover:bg-slate-200 text-slate-600"}`}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex-1" />
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors
              ${isDark ? "bg-slate-800 text-amber-400 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>

        {(config.app.bannerEnabled && config.app.bannerMessage) && (() => {
          const BannerIcon = bannerIcons[config.app.bannerType] || Info;
          return (
            <div className={`px-4 lg:px-8 py-2.5 border-b flex items-center gap-3 text-sm font-medium ${bannerColors[config.app.bannerType]}`}>
              <BannerIcon className="w-4 h-4 shrink-0" />
              <p className="flex-1">{config.app.bannerMessage}</p>
            </div>
          );
        })()}

        {(config.notifications.announcementEnabled && config.notifications.announcementText) && (
          <div className={`px-4 lg:px-8 py-2 border-b flex items-center gap-3 text-sm font-medium
            ${isDark ? "bg-purple-900/30 border-purple-700/30 text-purple-200" : "bg-purple-50 border-purple-100 text-purple-800"}`}>
            <Megaphone className="w-4 h-4 shrink-0" />
            <p className="flex-1">{config.notifications.announcementText}</p>
          </div>
        )}

        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden overflow-y-auto w-full max-w-full">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
