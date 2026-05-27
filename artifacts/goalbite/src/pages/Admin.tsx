import { useState, useEffect, useCallback } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/contexts/AdminContext";
import { useTheme } from "@/contexts/ThemeContext";
import {
  updateAdminConfig,
  getUserPage,
  searchUsers,
  grantPremium,
  revokePremium,
  banUser,
  unbanUser,
  deleteUserData,
  setAdminRole,
  getTotalUserCount,
  getPremiumUserCount,
  getRecentUsers,
  getAuditLog,
  getFeedbackList,
  updateFeedbackStatus,
  logAdminAction,
  type AdminUserRecord,
  type AuditEntry,
  type FeedbackItem,
} from "@/lib/adminService";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, CreditCard, Zap, Settings, BarChart3,
  MessageSquare, Shield, Bell, UtensilsCrossed, Sun, Moon,
  Search, Crown, Ban, Trash2, Check, X, ChevronRight,
  RefreshCw, Save, AlertTriangle, Info, Loader2, Plus,
  ToggleLeft, ToggleRight, Eye, EyeOff, Edit3, Leaf,
  Activity, TrendingUp, DollarSign, Clock, Menu,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type AdminTab =
  | "overview" | "users" | "subscriptions" | "features"
  | "limits" | "ai" | "settings" | "content" | "support"
  | "analytics" | "security" | "notifications";

const NAV_ITEMS: { key: AdminTab; label: string; icon: any }[] = [
  { key: "overview",       label: "Overview",        icon: LayoutDashboard },
  { key: "users",          label: "Users",            icon: Users },
  { key: "subscriptions",  label: "Subscriptions",    icon: CreditCard },
  { key: "features",       label: "Feature Flags",    icon: Zap },
  { key: "limits",         label: "Usage Limits",     icon: ToggleLeft },
  { key: "ai",             label: "AI Controls",      icon: Activity },
  { key: "settings",       label: "App Settings",     icon: Settings },
  { key: "content",        label: "Nutrition/Meals",  icon: UtensilsCrossed },
  { key: "support",        label: "Support",          icon: MessageSquare },
  { key: "analytics",      label: "Analytics",        icon: BarChart3 },
  { key: "security",       label: "Security",         icon: Shield },
  { key: "notifications",  label: "Notifications",    icon: Bell },
];

// ─── Shared UI ────────────────────────────────────────────────────────────────

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl border p-6 ${isDark ? "bg-[#1E293B] border-slate-700/50" : "bg-white border-slate-200"} ${className}`}>
      {children}
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color = "emerald", sub }: {
  label: string; value: string | number; icon: any; color?: string; sub?: string;
}) {
  const { isDark } = useTheme();
  return (
    <Card>
      <div className="flex items-start justify-between mb-3">
        <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? `bg-${color}-900/30 border border-${color}-700/30` : `bg-${color}-50 border border-${color}-100`}`}>
          <Icon className={`w-4 h-4 text-${color}-${isDark ? "400" : "600"}`} />
        </div>
      </div>
      <p className={`text-3xl font-extrabold tracking-tight ${isDark ? "text-slate-100" : "text-slate-900"}`}>{value}</p>
      {sub && <p className={`text-xs font-semibold mt-1.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>{sub}</p>}
    </Card>
  );
}

function Toggle({ enabled, onChange, disabled = false }: { enabled: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      onClick={() => !disabled && onChange(!enabled)}
      disabled={disabled}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

function SaveBtn({ onClick, loading, saved }: { onClick: () => void; loading: boolean; saved: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-emerald-500/20 disabled:opacity-60"
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
      {loading ? "Saving…" : saved ? "Saved!" : "Save Changes"}
    </button>
  );
}

function InputField({ label, value, onChange, type = "text", min, max, step, placeholder }: {
  label: string; value: string | number; onChange: (v: string) => void;
  type?: string; min?: number; max?: number; step?: number; placeholder?: string;
}) {
  const { isDark } = useTheme();
  return (
    <div>
      <label className={`block text-sm font-bold mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>{label}</label>
      <input
        type={type} value={value} onChange={(e) => onChange(e.target.value)}
        min={min} max={max} step={step} placeholder={placeholder}
        className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition
          ${isDark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"}`}
      />
    </div>
  );
}

function SectionHeader({ title, desc }: { title: string; desc?: string }) {
  const { isDark } = useTheme();
  return (
    <div className="mb-6">
      <h2 className={`text-xl font-extrabold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{title}</h2>
      {desc && <p className={`text-sm font-medium mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>{desc}</p>}
    </div>
  );
}

function Badge({ label, color }: { label: string; color: "green" | "red" | "yellow" | "blue" | "slate" }) {
  const cls = {
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    yellow: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  }[color];
  return <span className={`inline-flex px-2 py-0.5 rounded-md text-xs font-bold ${cls}`}>{label}</span>;
}

// ─── Tab: Overview ────────────────────────────────────────────────────────────

function TabOverview() {
  const { config } = useAdmin();
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, premium: 0, banned: 0 });
  const [recent, setRecent] = useState<AdminUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  useEffect(() => {
    Promise.all([getTotalUserCount(), getPremiumUserCount(), getRecentUsers(6)]).then(
      ([total, premium, recentUsers]) => {
        setStats({ total, premium, banned: 0 });
        setRecent(recentUsers);
        setLoading(false);
      }
    ).catch(() => setLoading(false));
  }, []);

  const revenueEstimate = stats.premium * config.subscription.premiumPriceINR;

  return (
    <div className="space-y-6">
      <SectionHeader title="Dashboard Overview" desc="Real-time snapshot of GoalBite's performance." />
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-7 h-7 animate-spin text-emerald-500" /></div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Users" value={stats.total} icon={Users} color="blue" sub="All registered users" />
            <StatCard label="Premium Users" value={stats.premium} icon={Crown} color="emerald" sub="Active subscriptions" />
            <StatCard label="Revenue Est." value={`₹${revenueEstimate.toLocaleString()}`} icon={DollarSign} color="purple" sub={`${stats.premium} × ₹${config.subscription.premiumPriceINR}/mo`} />
            <StatCard label="Free Users" value={stats.total - stats.premium} icon={Activity} color="orange" sub="On free plan" />
          </div>

          <Card>
            <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Recent Users</h3>
            <div className="space-y-2">
              {recent.length === 0 && <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>No users found.</p>}
              {recent.map((u) => (
                <div key={u.uid} className={`flex items-center justify-between p-3 rounded-xl ${isDark ? "bg-slate-800/60" : "bg-slate-50"}`}>
                  <div>
                    <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{u.name || "—"}</p>
                    <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{u.email || u.uid}</p>
                  </div>
                  <div className="flex gap-2">
                    {(u.subscription?.status === "active" || u.subscription?.status === "authenticated") && <Badge label="Premium" color="green" />}
                    {u.isAdmin && <Badge label="Admin" color="blue" />}
                    {u.banned && <Badge label="Banned" color="red" />}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Active Config</h3>
              <div className="space-y-2 text-sm">
                {[
                  ["App Name", config.app.name],
                  ["Premium Price", `₹${config.subscription.premiumPriceINR}/month`],
                  ["Free Daily Logs", String(config.limits.freeDailyLogs)],
                  ["Plans Enabled", config.subscription.plansEnabled ? "Yes" : "No"],
                  ["Maintenance Mode", config.app.maintenanceMode ? "ON" : "OFF"],
                  ["AI Enabled", config.ai.enabled ? "Yes" : "No"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className={isDark ? "text-slate-400" : "text-slate-500"}>{k}</span>
                    <span className={`font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{v}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Feature Status</h3>
              <div className="space-y-2 text-sm">
                {Object.entries(config.features).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center">
                    <span className={`capitalize ${isDark ? "text-slate-400" : "text-slate-500"}`}>{k.replace(/([A-Z])/g, " $1")}</span>
                    <Badge label={v ? "ON" : "OFF"} color={v ? "green" : "red"} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Tab: Users ───────────────────────────────────────────────────────────────

function TabUsers() {
  const { user: adminUser } = useAuth();
  const { isDark } = useTheme();
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [searchQ, setSearchQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  async function loadUsers() {
    setLoading(true);
    try {
      const { users: u } = await getUserPage(20);
      setUsers(u);
    } catch (e: any) {
      setMsg("Failed to load users: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    if (!searchQ.trim()) { loadUsers(); return; }
    setLoading(true);
    try {
      const results = await searchUsers(searchQ.trim());
      setUsers(results);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadUsers(); }, []);

  async function doAction(uid: string, action: () => Promise<void>, label: string, targetEmail?: string) {
    setActionLoading(uid + label);
    try {
      await action();
      await logAdminAction({ adminUid: adminUser!.uid, adminEmail: adminUser!.email || "", action: label, targetUid: uid, targetEmail });
      setMsg(`${label} applied.`);
      loadUsers();
    } catch (e: any) {
      setMsg("Error: " + e.message);
    } finally {
      setActionLoading(null);
      setTimeout(() => setMsg(""), 3000);
    }
  }

  const isPremium = (u: AdminUserRecord) =>
    u.subscription?.status === "active" || u.subscription?.status === "authenticated";

  return (
    <div className="space-y-5">
      <SectionHeader title="User Management" desc="Search, view, and manage all registered users." />

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={searchQ} onChange={(e) => setSearchQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search by email…"
            className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition
              ${isDark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-200 text-slate-900 placeholder-slate-400"}`}
          />
        </div>
        <button onClick={handleSearch} className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm transition-all">Search</button>
        <button onClick={loadUsers} className={`px-3 py-2.5 rounded-xl border text-sm font-medium transition ${isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {msg && <p className={`text-sm font-semibold px-4 py-2 rounded-xl ${msg.startsWith("Error") ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"}`}>{msg}</p>}

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-emerald-500" /></div>
      ) : (
        <div className="space-y-2">
          {users.length === 0 && <p className={`text-sm text-center py-8 ${isDark ? "text-slate-400" : "text-slate-500"}`}>No users found.</p>}
          {users.map((u) => (
            <Card key={u.uid} className="!p-0 overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === u.uid ? null : u.uid)}
                className={`w-full flex items-center gap-4 p-4 text-left transition ${isDark ? "hover:bg-slate-700/30" : "hover:bg-slate-50/80"}`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                  ${isDark ? "bg-emerald-900/30 border border-emerald-700/30 text-emerald-400" : "bg-emerald-100 border border-emerald-200 text-emerald-700"}`}>
                  {(u.name || u.email || "U")[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold truncate ${isDark ? "text-slate-100" : "text-slate-900"}`}>{u.name || "(no name)"}</p>
                  <p className={`text-xs truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>{u.email || u.uid}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {isPremium(u) && <Badge label="Premium" color="green" />}
                  {u.isAdmin && <Badge label="Admin" color="blue" />}
                  {u.banned && <Badge label="Banned" color="red" />}
                  <ChevronRight className={`w-4 h-4 transition-transform ${expanded === u.uid ? "rotate-90" : ""} ${isDark ? "text-slate-500" : "text-slate-400"}`} />
                </div>
              </button>

              <AnimatePresence>
                {expanded === u.uid && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`border-t px-4 py-4 ${isDark ? "border-slate-700/50" : "border-slate-100"}`}>
                      <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                        {[
                          ["UID", u.uid],
                          ["Email", u.email || "—"],
                          ["Plan", isPremium(u) ? "Premium" : "Free"],
                          ["Sub ID", u.subscription?.subscriptionId || "—"],
                          ["Activated", u.subscription?.activatedAt ? new Date(u.subscription.activatedAt).toLocaleDateString() : "—"],
                          ["Admin", u.isAdmin ? "Yes" : "No"],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <span className={`font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>{k}: </span>
                            <span className={isDark ? "text-slate-300" : "text-slate-700"}>{v}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {!isPremium(u) ? (
                          <ActionBtn label="Grant Premium" icon={Crown} color="emerald"
                            loading={actionLoading === u.uid + "Grant Premium"}
                            onClick={() => doAction(u.uid, () => grantPremium(u.uid), "Grant Premium", u.email)} />
                        ) : (
                          <ActionBtn label="Revoke Premium" icon={Crown} color="orange"
                            loading={actionLoading === u.uid + "Revoke Premium"}
                            onClick={() => doAction(u.uid, () => revokePremium(u.uid), "Revoke Premium", u.email)} />
                        )}
                        {!u.banned ? (
                          <ActionBtn label="Ban User" icon={Ban} color="red"
                            loading={actionLoading === u.uid + "Ban User"}
                            onClick={() => doAction(u.uid, () => banUser(u.uid), "Ban User", u.email)} />
                        ) : (
                          <ActionBtn label="Unban User" icon={Check} color="blue"
                            loading={actionLoading === u.uid + "Unban User"}
                            onClick={() => doAction(u.uid, () => unbanUser(u.uid), "Unban User", u.email)} />
                        )}
                        {!u.isAdmin ? (
                          <ActionBtn label="Make Admin" icon={Shield} color="blue"
                            loading={actionLoading === u.uid + "Make Admin"}
                            onClick={() => doAction(u.uid, () => setAdminRole(u.uid, true), "Make Admin", u.email)} />
                        ) : (
                          <ActionBtn label="Remove Admin" icon={Shield} color="slate"
                            loading={actionLoading === u.uid + "Remove Admin"}
                            onClick={() => doAction(u.uid, () => setAdminRole(u.uid, false), "Remove Admin", u.email)} />
                        )}
                        <ActionBtn label="Delete Data" icon={Trash2} color="red" variant="ghost"
                          loading={actionLoading === u.uid + "Delete Data"}
                          onClick={() => { if (confirm(`Delete all Firestore data for ${u.email}?`)) doAction(u.uid, () => deleteUserData(u.uid), "Delete Data", u.email); }} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function ActionBtn({ label, icon: Icon, color, onClick, loading, variant = "solid" }: {
  label: string; icon: any; color: string; onClick: () => void; loading?: boolean; variant?: "solid" | "ghost";
}) {
  const base = variant === "ghost"
    ? `border text-${color}-600 dark:text-${color}-400 border-${color}-200 dark:border-${color}-700/50 hover:bg-${color}-50 dark:hover:bg-${color}-900/20`
    : `bg-${color}-500 hover:bg-${color}-600 text-white shadow-sm`;
  return (
    <button onClick={onClick} disabled={loading}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-60 ${base}`}>
      {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Icon className="w-3 h-3" />}
      {label}
    </button>
  );
}

// ─── Tab: Subscriptions ───────────────────────────────────────────────────────

function TabSubscriptions() {
  const { config } = useAdmin();
  const { isDark } = useTheme();
  const [price, setPrice] = useState(String(config.subscription.premiumPriceINR));
  const [plansEnabled, setPlansEnabled] = useState(config.subscription.plansEnabled);
  const [trialDays, setTrialDays] = useState(String(config.subscription.trialDays));
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("10");
  const [couponExpiry, setCouponExpiry] = useState("");
  const [coupons, setCoupons] = useState(config.subscription.coupons || []);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setPrice(String(config.subscription.premiumPriceINR));
    setPlansEnabled(config.subscription.plansEnabled);
    setTrialDays(String(config.subscription.trialDays));
    setCoupons(config.subscription.coupons || []);
  }, [config]);

  async function save() {
    setLoading(true);
    await updateAdminConfig({
      subscription: {
        ...config.subscription,
        premiumPriceINR: Number(price),
        plansEnabled,
        trialDays: Number(trialDays),
        coupons,
      },
    });
    setSaved(true); setLoading(false);
    setTimeout(() => setSaved(false), 2000);
  }

  function addCoupon() {
    if (!couponCode.trim()) return;
    setCoupons([...coupons, { code: couponCode.trim().toUpperCase(), discountPct: Number(couponDiscount), expiry: couponExpiry, active: true }]);
    setCouponCode(""); setCouponDiscount("10"); setCouponExpiry("");
  }

  function removeCoupon(code: string) { setCoupons(coupons.filter((c) => c.code !== code)); }

  return (
    <div className="space-y-6">
      <SectionHeader title="Subscription Management" desc="Control pricing, plans, trials, and coupon codes." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Plan Settings</h3>
          <div className="space-y-4">
            <InputField label="Premium Price (₹/month)" value={price} onChange={setPrice} type="number" min={1} />
            <InputField label="Trial Period (days, 0 = no trial)" value={trialDays} onChange={setTrialDays} type="number" min={0} max={90} />
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>Premium Plans Enabled</p>
                <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Disable to hide upgrade buttons app-wide</p>
              </div>
              <Toggle enabled={plansEnabled} onChange={setPlansEnabled} />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Coupon Codes</h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <InputField label="Code" value={couponCode} onChange={setCouponCode} placeholder="SAVE20" />
              <InputField label="Discount %" value={couponDiscount} onChange={setCouponDiscount} type="number" min={1} max={100} />
            </div>
            <InputField label="Expiry Date" value={couponExpiry} onChange={setCouponExpiry} type="date" />
            <button onClick={addCoupon} className="flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm transition-all">
              <Plus className="w-3.5 h-3.5" /> Add Coupon
            </button>

            <div className="space-y-2 mt-2">
              {coupons.length === 0 && <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>No coupons yet.</p>}
              {coupons.map((c) => (
                <div key={c.code} className={`flex items-center justify-between px-3 py-2 rounded-xl ${isDark ? "bg-slate-800" : "bg-slate-50"}`}>
                  <div>
                    <span className={`text-sm font-extrabold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{c.code}</span>
                    <span className={`ml-2 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{c.discountPct}% off</span>
                    {c.expiry && <span className={`ml-2 text-xs ${isDark ? "text-slate-500" : "text-slate-400"}`}>exp {c.expiry}</span>}
                  </div>
                  <button onClick={() => removeCoupon(c.code)} className="text-red-400 hover:text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <SaveBtn onClick={save} loading={loading} saved={saved} />
    </div>
  );
}

// ─── Tab: Feature Flags ───────────────────────────────────────────────────────

function TabFeatures() {
  const { config } = useAdmin();
  const { isDark } = useTheme();
  const [features, setFeatures] = useState(config.features);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setFeatures(config.features); }, [config]);

  const FEATURE_DEFS = [
    { key: "mealGeneration" as const, label: "Meal Generation", desc: "Allow users to generate diet plans", tier: "Free" },
    { key: "progressTracking" as const, label: "Progress Tracking", desc: "Log weight, calories, macros", tier: "Free" },
    { key: "foodLogging" as const, label: "Food Logging (Food Builder)", desc: "Ingredient-based food entry", tier: "Free" },
    { key: "savedPlans" as const, label: "Saved Plans", desc: "Save and reload diet plans", tier: "Free" },
    { key: "ingredientPreferences" as const, label: "Ingredient Preferences", desc: "Personalise meal plans by ingredients", tier: "Premium" },
  ];

  async function save() {
    setLoading(true);
    await updateAdminConfig({ features });
    setSaved(true); setLoading(false);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Feature Control" desc="Toggle individual features on or off for all users instantly." />
      <Card>
        <div className="space-y-4">
          {FEATURE_DEFS.map(({ key, label, desc, tier }) => (
            <div key={key} className={`flex items-center justify-between p-4 rounded-xl ${isDark ? "bg-slate-800/60" : "bg-slate-50"}`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{label}</p>
                  <Badge label={tier} color={tier === "Premium" ? "green" : "slate"} />
                </div>
                <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{desc}</p>
              </div>
              <Toggle enabled={features[key]} onChange={(v) => setFeatures({ ...features, [key]: v })} />
            </div>
          ))}
        </div>
      </Card>
      <SaveBtn onClick={save} loading={loading} saved={saved} />
    </div>
  );
}

// ─── Tab: Usage Limits ────────────────────────────────────────────────────────

function TabLimits() {
  const { config } = useAdmin();
  const { isDark } = useTheme();
  const [limits, setLimits] = useState(config.limits);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setLimits(config.limits); }, [config]);

  async function save() {
    setLoading(true);
    await updateAdminConfig({ limits });
    setSaved(true); setLoading(false);
    setTimeout(() => setSaved(false), 2000);
  }

  const LIMIT_DEFS: { key: keyof typeof limits; label: string; desc: string; unit: string }[] = [
    { key: "freeDailyLogs", label: "Free Daily Log Entries", desc: "Max progress entries per day on free plan", unit: "entries/day" },
    { key: "freeSavedPlans", label: "Free Saved Plans", desc: "Max diet plans free users can save", unit: "plans" },
    { key: "freeAIRequestsPerDay", label: "Free AI Requests/Day", desc: "Daily AI meal generation requests for free users", unit: "requests/day" },
    { key: "maxUploadSizeMB", label: "Max Upload Size", desc: "Maximum file upload size in MB", unit: "MB" },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader title="Usage Limits" desc="Control resource limits per plan. Changes apply instantly." />
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIMIT_DEFS.map(({ key, label, desc, unit }) => (
            <div key={key} className={`p-4 rounded-xl ${isDark ? "bg-slate-800/60" : "bg-slate-50"}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{label}</p>
                  <p className={`text-xs mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>{desc}</p>
                </div>
                <Badge label="Free Tier" color="slate" />
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number" min={0} value={limits[key]}
                  onChange={(e) => setLimits({ ...limits, [key]: Number(e.target.value) })}
                  className={`w-24 rounded-xl border px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition
                    ${isDark ? "bg-slate-700 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-900"}`}
                />
                <span className={`text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>{unit}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className={`flex items-start gap-3 p-4 rounded-xl border ${isDark ? "bg-blue-900/20 border-blue-700/30 text-blue-300" : "bg-blue-50 border-blue-200 text-blue-700"}`}>
        <Info className="w-4 h-4 mt-0.5 shrink-0" />
        <p className="text-xs font-medium">Premium users have unlimited access to all features regardless of these limits.</p>
      </div>
      <SaveBtn onClick={save} loading={loading} saved={saved} />
    </div>
  );
}

// ─── Tab: AI Controls ─────────────────────────────────────────────────────────

function TabAI() {
  const { config } = useAdmin();
  const { isDark } = useTheme();
  const [ai, setAi] = useState(config.ai);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setAi(config.ai); }, [config]);

  async function save() {
    setLoading(true);
    await updateAdminConfig({ ai });
    setSaved(true); setLoading(false);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="AI Controls" desc="Configure AI model settings, cost caps, and usage controls." />
      <Card>
        <div className="space-y-5">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <div>
              <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>AI Modules Enabled</p>
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Toggle all AI-powered features on/off globally</p>
            </div>
            <Toggle enabled={ai.enabled} onChange={(v) => setAi({ ...ai, enabled: v })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-bold mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>Provider</label>
              <select value={ai.provider} onChange={(e) => setAi({ ...ai, provider: e.target.value })}
                className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition
                  ${isDark ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"}`}>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="gemini">Google Gemini</option>
                <option value="openrouter">OpenRouter</option>
              </select>
            </div>
            <div>
              <label className={`block text-sm font-bold mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>Model</label>
              <select value={ai.model} onChange={(e) => setAi({ ...ai, model: e.target.value })}
                className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition
                  ${isDark ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"}`}>
                <option value="gpt-4o-mini">gpt-4o-mini</option>
                <option value="gpt-4o">gpt-4o</option>
                <option value="claude-3-5-haiku-20241022">claude-3-5-haiku</option>
                <option value="claude-3-5-sonnet-20241022">claude-3-5-sonnet</option>
                <option value="gemini-1.5-flash">gemini-1.5-flash</option>
                <option value="gemini-1.5-pro">gemini-1.5-pro</option>
              </select>
            </div>
            <InputField label="Max Tokens / Request" value={ai.maxTokensPerRequest} onChange={(v) => setAi({ ...ai, maxTokensPerRequest: Number(v) })} type="number" min={100} max={32000} />
            <InputField label="Daily Cost Limit (USD)" value={ai.dailyCostLimitUSD} onChange={(v) => setAi({ ...ai, dailyCostLimitUSD: Number(v) })} type="number" min={0} step={0.5} />
          </div>
        </div>
      </Card>
      <SaveBtn onClick={save} loading={loading} saved={saved} />
    </div>
  );
}

// ─── Tab: App Settings ────────────────────────────────────────────────────────

function TabSettings() {
  const { config } = useAdmin();
  const { isDark } = useTheme();
  const [appCfg, setAppCfg] = useState(config.app);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setAppCfg(config.app); }, [config]);

  async function save() {
    setLoading(true);
    await updateAdminConfig({ app: appCfg });
    setSaved(true); setLoading(false);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="App Settings" desc="Branding, maintenance mode, banners, and legal links." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Branding</h3>
          <div className="space-y-4">
            <InputField label="App Name" value={appCfg.name} onChange={(v) => setAppCfg({ ...appCfg, name: v })} />
            <InputField label="Logo URL (optional)" value={appCfg.logoUrl} onChange={(v) => setAppCfg({ ...appCfg, logoUrl: v })} placeholder="https://…" />
            <InputField label="Contact Email" value={appCfg.contactEmail} onChange={(v) => setAppCfg({ ...appCfg, contactEmail: v })} type="email" />
            <InputField label="Terms URL" value={appCfg.termsUrl} onChange={(v) => setAppCfg({ ...appCfg, termsUrl: v })} placeholder="https://…" />
            <InputField label="Privacy URL" value={appCfg.privacyUrl} onChange={(v) => setAppCfg({ ...appCfg, privacyUrl: v })} placeholder="https://…" />
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Maintenance Mode</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>Maintenance Mode</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Show maintenance screen to all non-admin users</p>
                </div>
                <Toggle enabled={appCfg.maintenanceMode} onChange={(v) => setAppCfg({ ...appCfg, maintenanceMode: v })} />
              </div>
              <div>
                <label className={`block text-sm font-bold mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>Maintenance Message</label>
                <textarea
                  value={appCfg.maintenanceMessage}
                  onChange={(e) => setAppCfg({ ...appCfg, maintenanceMessage: e.target.value })}
                  rows={3}
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition resize-none
                    ${isDark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900"}`}
                />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Banner Announcement</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>Show Banner</p>
                <Toggle enabled={appCfg.bannerEnabled} onChange={(v) => setAppCfg({ ...appCfg, bannerEnabled: v })} />
              </div>
              <div>
                <label className={`block text-sm font-bold mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>Banner Type</label>
                <div className="flex gap-2">
                  {(["info", "warning", "success"] as const).map((t) => (
                    <button key={t} onClick={() => setAppCfg({ ...appCfg, bannerType: t })}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition capitalize
                        ${appCfg.bannerType === t
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                          : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <InputField label="Banner Message" value={appCfg.bannerMessage} onChange={(v) => setAppCfg({ ...appCfg, bannerMessage: v })} placeholder="Announcement text…" />
            </div>
          </Card>
        </div>
      </div>

      <SaveBtn onClick={save} loading={loading} saved={saved} />
    </div>
  );
}

// ─── Tab: Content / Nutrition ──────────────────────────────────────────────────

function TabContent() {
  const { isDark } = useTheme();
  const CATEGORIES = ["protein", "carbs", "fats", "vegetables"];

  return (
    <div className="space-y-6">
      <SectionHeader title="Nutrition & Meal Controls" desc="Manage ingredient categories and nutritional data display settings." />

      <Card>
        <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Food Categories</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <div key={cat} className={`flex items-center justify-between p-4 rounded-xl ${isDark ? "bg-slate-800/60" : "bg-slate-50"}`}>
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  cat === "protein" ? "bg-purple-500" :
                  cat === "carbs" ? "bg-yellow-500" :
                  cat === "fats" ? "bg-orange-500" : "bg-emerald-500"}`} />
                <p className={`text-sm font-bold capitalize ${isDark ? "text-slate-100" : "text-slate-900"}`}>{cat}</p>
              </div>
              <Badge label="Active" color="green" />
            </div>
          ))}
        </div>
        <p className={`mt-4 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          The food database is built-in. To add/remove foods, update <code className="font-mono">src/lib/foodDatabase.ts</code>.
        </p>
      </Card>

      <Card>
        <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Nutrition Display Settings</h3>
        <div className={`p-4 rounded-xl flex items-center gap-3 ${isDark ? "bg-blue-900/20 border border-blue-700/30" : "bg-blue-50 border border-blue-200"}`}>
          <Info className={`w-4 h-4 shrink-0 ${isDark ? "text-blue-400" : "text-blue-600"}`} />
          <p className={`text-sm font-medium ${isDark ? "text-blue-300" : "text-blue-700"}`}>
            Nutrition values are calculated using the TDEE/macro algorithm in <code className="font-mono">calculations.ts</code>. Macro ratios and calorie targets can be adjusted there.
          </p>
        </div>
      </Card>
    </div>
  );
}

// ─── Tab: Support ─────────────────────────────────────────────────────────────

function TabSupport() {
  const { isDark } = useTheme();
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "open" | "in_progress" | "resolved">("all");

  async function load() {
    setLoading(true);
    const data = await getFeedbackList(100);
    setItems(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function changeStatus(id: string, status: FeedbackItem["status"]) {
    await updateFeedbackStatus(id, status);
    setItems(items.map((i) => i.id === id ? { ...i, status } : i));
  }

  const filtered = filter === "all" ? items : items.filter((i) => i.status === filter);

  const statusColor: Record<string, "green" | "yellow" | "blue" | "slate"> = {
    open: "blue", in_progress: "yellow", resolved: "green", closed: "slate",
  };

  return (
    <div className="space-y-5">
      <SectionHeader title="Support System" desc="View and manage user feedback, bug reports, and contact requests." />

      <div className="flex gap-2 flex-wrap">
        {(["all", "open", "in_progress", "resolved"] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition capitalize border-2
              ${filter === s ? "bg-emerald-500 border-emerald-500 text-white" : `border-slate-200 dark:border-slate-700 ${isDark ? "text-slate-400" : "text-slate-600"}`}`}>
            {s.replace("_", " ")}
          </button>
        ))}
        <button onClick={load} className={`ml-auto px-3 py-2 rounded-xl border text-sm transition ${isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-emerald-500" /></div>
      ) : filtered.length === 0 ? (
        <div className={`text-center py-12 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-40" />
          <p className="text-sm font-medium">No {filter === "all" ? "" : filter} submissions.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <Card key={item.id} className="!p-4">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2">
                  <Badge label={item.type} color="blue" />
                  <Badge label={item.status.replace("_", " ")} color={statusColor[item.status] || "slate"} />
                </div>
                <select
                  value={item.status}
                  onChange={(e) => item.id && changeStatus(item.id, e.target.value as FeedbackItem["status"])}
                  className={`text-xs font-bold rounded-lg border px-2 py-1 ${isDark ? "bg-slate-800 border-slate-600 text-slate-200" : "bg-white border-slate-200 text-slate-700"}`}
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <p className={`text-sm font-medium ${isDark ? "text-slate-200" : "text-slate-800"}`}>{item.message}</p>
              {item.email && <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>From: {item.email}</p>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Tab: Analytics ───────────────────────────────────────────────────────────

function TabAnalytics() {
  const { isDark } = useTheme();
  const [stats, setStats] = useState({ total: 0, premium: 0 });
  const { config } = useAdmin();

  useEffect(() => {
    Promise.all([getTotalUserCount(), getPremiumUserCount()]).then(([total, premium]) => setStats({ total, premium }));
  }, []);

  const conversionRate = stats.total > 0 ? ((stats.premium / stats.total) * 100).toFixed(1) : "0";
  const revenueEstimate = stats.premium * config.subscription.premiumPriceINR;

  return (
    <div className="space-y-6">
      <SectionHeader title="Analytics" desc="User growth, conversion rates, and revenue metrics." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={stats.total} icon={Users} color="blue" />
        <StatCard label="Premium Users" value={stats.premium} icon={Crown} color="emerald" />
        <StatCard label="Conversion Rate" value={`${conversionRate}%`} icon={TrendingUp} color="purple" sub="Free → Premium" />
        <StatCard label="MRR Estimate" value={`₹${revenueEstimate.toLocaleString()}`} icon={DollarSign} color="orange" sub="Monthly recurring" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Plan Distribution</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className={isDark ? "text-slate-300" : "text-slate-700"}>Free Users</span>
                <span className={isDark ? "text-slate-400" : "text-slate-500"}>{stats.total - stats.premium}</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full bg-slate-400 rounded-full" style={{ width: stats.total > 0 ? `${((stats.total - stats.premium) / stats.total) * 100}%` : "0%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className={isDark ? "text-slate-300" : "text-slate-700"}>Premium Users</span>
                <span className={isDark ? "text-slate-400" : "text-slate-500"}>{stats.premium}</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: stats.total > 0 ? `${(stats.premium / stats.total) * 100}%` : "0%" }} />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Revenue Breakdown</h3>
          <div className="space-y-3 text-sm">
            {[
              ["Plan Price", `₹${config.subscription.premiumPriceINR}/mo`],
              ["Active Subs", String(stats.premium)],
              ["Estimated MRR", `₹${revenueEstimate.toLocaleString()}`],
              ["Estimated ARR", `₹${(revenueEstimate * 12).toLocaleString()}`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className={isDark ? "text-slate-400" : "text-slate-500"}>{k}</span>
                <span className={`font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── Tab: Security ────────────────────────────────────────────────────────────

function TabSecurity() {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [log, setLog] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const entries = await getAuditLog(50);
    setLog(entries);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-6">
      <SectionHeader title="Security & Audit Log" desc="Admin actions are automatically logged here." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <h3 className={`text-base font-bold mb-3 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Current Session</h3>
          <div className="space-y-2 text-sm">
            {[
              ["Admin UID", user?.uid?.slice(0, 16) + "…"],
              ["Email", user?.email || "—"],
              ["Role", "Super Admin"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className={isDark ? "text-slate-400" : "text-slate-500"}>{k}</span>
                <span className={`font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className={`text-base font-bold mb-3 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Security Notes</h3>
          <ul className={`text-xs space-y-1.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            <li>• Admin access granted via <code>users/{"{uid}"}.isAdmin = true</code> in Firestore</li>
            <li>• All admin actions are logged to the audit log below</li>
            <li>• Secure Firestore rules recommended for production</li>
            <li>• Razorpay keys are stored as environment secrets only</li>
          </ul>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-base font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>Audit Log</h3>
          <button onClick={load} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
            <RefreshCw className="w-3 h-3" /> Refresh
          </button>
        </div>
        {loading ? (
          <div className="flex justify-center py-6"><Loader2 className="w-5 h-5 animate-spin text-emerald-500" /></div>
        ) : log.length === 0 ? (
          <p className={`text-sm text-center py-6 ${isDark ? "text-slate-400" : "text-slate-500"}`}>No audit entries yet. Actions will appear here.</p>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {log.map((entry, i) => (
              <div key={entry.id || i} className={`flex items-start justify-between gap-3 p-3 rounded-xl ${isDark ? "bg-slate-800/60" : "bg-slate-50"}`}>
                <div>
                  <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{entry.action}</p>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    By: {entry.adminEmail || entry.adminUid?.slice(0, 8)}
                    {entry.targetEmail ? ` → ${entry.targetEmail}` : ""}
                  </p>
                </div>
                <span className={`text-xs shrink-0 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  {entry.timestamp?.toDate?.()?.toLocaleString() || "—"}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

// ─── Tab: Notifications ───────────────────────────────────────────────────────

function TabNotifications() {
  const { config } = useAdmin();
  const { isDark } = useTheme();
  const [notif, setNotif] = useState(config.notifications);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setNotif(config.notifications); }, [config]);

  async function save() {
    setLoading(true);
    await updateAdminConfig({ notifications: notif });
    setSaved(true); setLoading(false);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Notifications & Announcements" desc="Control in-app announcements and notification settings." />

      <Card>
        <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>In-App Announcement</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>Show Announcement Banner</p>
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Appears at top of every page for all logged-in users</p>
            </div>
            <Toggle enabled={notif.announcementEnabled} onChange={(v) => setNotif({ ...notif, announcementEnabled: v })} />
          </div>
          <div>
            <label className={`block text-sm font-bold mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>Announcement Text</label>
            <textarea
              value={notif.announcementText}
              onChange={(e) => setNotif({ ...notif, announcementText: e.target.value })}
              rows={3}
              placeholder="🎉 New feature: meal export now available for Premium users!"
              className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition resize-none
                ${isDark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900"}`}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className={`text-base font-bold mb-4 ${isDark ? "text-slate-100" : "text-slate-900"}`}>Email Notifications</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>Email Notifications Enabled</p>
            <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Requires SMTP configuration in API server</p>
          </div>
          <Toggle enabled={notif.emailEnabled} onChange={(v) => setNotif({ ...notif, emailEnabled: v })} />
        </div>
      </Card>

      <SaveBtn onClick={save} loading={loading} saved={saved} />
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────

export default function Admin() {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, configLoading } = useAdmin();
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading || configLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? "bg-[#0B1120]" : "bg-slate-50"}`}>
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!user) return <Redirect to="/login" />;
  if (!isAdmin) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? "bg-[#0B1120] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
        <div className="text-center">
          <Shield className="w-12 h-12 mx-auto mb-4 text-red-500 opacity-60" />
          <h1 className="text-xl font-extrabold mb-2">Access Denied</h1>
          <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>You do not have admin privileges.</p>
          <p className={`text-xs mt-2 ${isDark ? "text-slate-500" : "text-slate-400"}`}>Set <code>isAdmin: true</code> on your Firestore user document to gain access.</p>
        </div>
      </div>
    );
  }

  const TAB_COMPONENTS: Record<AdminTab, React.ReactNode> = {
    overview: <TabOverview />,
    users: <TabUsers />,
    subscriptions: <TabSubscriptions />,
    features: <TabFeatures />,
    limits: <TabLimits />,
    ai: <TabAI />,
    settings: <TabSettings />,
    content: <TabContent />,
    support: <TabSupport />,
    analytics: <TabAnalytics />,
    security: <TabSecurity />,
    notifications: <TabNotifications />,
  };

  return (
    <div className={`min-h-screen flex ${isDark ? "bg-[#0B1120] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-60 z-30 flex flex-col border-r shadow-xl transition-transform duration-300
        ${isDark ? "bg-[#111827] border-slate-700/50" : "bg-white border-slate-200"}
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>

        <div className={`p-5 border-b flex items-center gap-3 ${isDark ? "border-slate-700/50" : "border-slate-100"}`}>
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className={`text-sm font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}>Admin Panel</p>
            <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>GoalBite</p>
          </div>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto space-y-0.5">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => { setActiveTab(key); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${activeTab === key
                  ? isDark ? "bg-emerald-900/30 text-emerald-400 border border-emerald-700/30" : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : isDark ? "text-slate-400 hover:text-slate-100 hover:bg-slate-700/40" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
            >
              <Icon className={`w-4 h-4 ${activeTab === key ? "text-emerald-500" : ""}`} />
              {label}
            </button>
          ))}
        </nav>

        <div className={`p-3 border-t ${isDark ? "border-slate-700/50" : "border-slate-100"}`}>
          <a href="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${isDark ? "text-slate-400 hover:text-slate-100 hover:bg-slate-700/40" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}>
            <Leaf className="w-4 h-4" />
            Back to App
          </a>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        {/* Header */}
        <header className={`sticky top-0 z-10 h-14 flex items-center gap-4 px-4 lg:px-8 border-b shadow-sm backdrop-blur-xl
          ${isDark ? "bg-[#0B1120]/90 border-slate-700/50" : "bg-white/80 border-slate-200"}`}>
          <button onClick={() => setSidebarOpen(true)}
            className={`lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition
              ${isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-300" : "bg-slate-100 hover:bg-slate-200 text-slate-600"}`}>
            <Menu className="w-4 h-4" />
          </button>
          <div className={`flex items-center gap-2 text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
            {NAV_ITEMS.find((n) => n.key === activeTab)?.label}
          </div>
          <div className="flex-1" />
          <button onClick={toggleTheme}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition ${isDark ? "bg-slate-800 text-amber-400 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold
            ${isDark ? "bg-emerald-900/30 border border-emerald-700/30 text-emerald-400" : "bg-emerald-50 border border-emerald-100 text-emerald-700"}`}>
            <Shield className="w-3 h-3" />
            {user?.email?.split("@")[0]}
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {TAB_COMPONENTS[activeTab]}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
