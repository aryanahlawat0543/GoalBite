import { useState } from "react";
import { Crown, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "wouter";

interface PremiumGateProps {
  children: React.ReactNode;
  feature?: string;
  description?: string;
  className?: string;
}

export default function PremiumGate({
  children,
  feature = "this feature",
  description,
  className = "",
}: PremiumGateProps) {
  const { isPremium, openCheckout } = useSubscription();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isPremium) return <>{children}</>;

  async function handleUpgrade() {
    if (!user) return;
    setError("");
    setLoading(true);
    try {
      await openCheckout();
    } catch (err: any) {
      if (err?.message !== "dismissed") {
        setError(err?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`relative rounded-3xl overflow-hidden ${className}`}>
      <div className="pointer-events-none select-none opacity-20 blur-[3px] saturate-50">
        {children}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 dark:bg-[#0B1120]/80 backdrop-blur-sm border-2 border-dashed border-emerald-300 dark:border-emerald-700 rounded-3xl"
      >
        <div className="text-center px-6 py-8 max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/40 dark:to-teal-900/30 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/10">
            <Crown className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>

          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">
            Premium Feature
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-6 leading-relaxed">
            {description ?? `Upgrade to Premium to unlock ${feature} and get full access to GoalBite.`}
          </p>

          {error && (
            <p className="text-red-500 text-xs font-semibold mb-3">{error}</p>
          )}

          {user ? (
            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? (
                <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
              ) : (
                <Crown className="w-4 h-4" />
              )}
              {loading ? "Opening checkout…" : "Upgrade — ₹299/month"}
            </button>
          ) : (
            <Link
              href="/signup"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5"
            >
              <Lock className="w-4 h-4" />
              Sign up to Upgrade
            </Link>
          )}

          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500 font-medium">
            UPI · Cards · Net Banking · Cancel anytime
          </p>
        </div>
      </motion.div>
    </div>
  );
}
