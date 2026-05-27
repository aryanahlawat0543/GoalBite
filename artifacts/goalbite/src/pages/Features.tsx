import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Brain, BarChart3, Target, Activity, Clock, Shield, Zap, Heart,
  Flame, Droplets, TrendingUp, CheckCircle, ArrowRight, Leaf
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" } }),
};

const coreFeatures = [
  {
    icon: Zap,
    color: "bg-amber-50 text-amber-600 border-amber-100",
    title: "Smart Calorie Calculator",
    desc: "Computes your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) using the Mifflin–St Jeor equation — the gold standard in sports nutrition science.",
    bullets: ["Accounts for age, gender, height, weight", "Adjusts for 5 activity levels", "Dynamically updates on profile change"],
  },
  {
    icon: Brain,
    color: "bg-violet-50 text-violet-600 border-violet-100",
    title: "AI-Powered Meal Plans",
    desc: "Our generator doesn't just pick random foods — it balances your protein, carbs, and fat targets across 3–5 meals with intelligent portion sizing.",
    bullets: ["120+ real whole-food ingredients", "Ingredient preference filtering", "Meal timing optimization"],
  },
  {
    icon: Activity,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    title: "Progress Analytics",
    desc: "Track every meaningful metric across days, weeks, and months. Interactive charts reveal trends invisible to the naked eye.",
    bullets: ["Weight trajectory with moving average", "Macro adherence heatmap", "Hydration streak tracking"],
  },
  {
    icon: Target,
    color: "bg-rose-50 text-rose-600 border-rose-100",
    title: "Goal-Oriented Macros",
    desc: "Fat loss, muscle gain, or maintenance — your macros are computed and auto-adjusted based on your current stats and goal.",
    bullets: ["Fat loss: calorie deficit with high protein", "Muscle gain: calorie surplus with precision", "Maintenance: maintenance-calorie balance"],
  },
  {
    icon: Clock,
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
    title: "Meal Timing Intelligence",
    desc: "Eating at the right time amplifies results. GoalBite surfaces evidence-based recommendations tied to your lifestyle.",
    bullets: ["Pre/post workout nutrition windows", "Circadian rhythm alignment", "Protein distribution across meals"],
  },
  {
    icon: Shield,
    color: "bg-teal-50 text-teal-600 border-teal-100",
    title: "Dietary Preferences",
    desc: "Whether vegetarian, vegan, or Jain — GoalBite generates plans that stay strictly within your food boundaries.",
    bullets: ["Vegetarian, Vegan, Jain filters", "Ingredient exclusion lists", "Zero cross-contamination logic"],
  },
];

const metrics = [
  { icon: Flame, label: "Calories Tracked", value: "1,840 kcal", sub: "Daily target" },
  { icon: Heart, label: "Protein Goal", value: "180g", sub: "Per day" },
  { icon: Droplets, label: "Hydration", value: "3.2L", sub: "Recommended" },
  { icon: TrendingUp, label: "Weight Trend", value: "−0.4 kg", sub: "This week" },
];

const usps = [
  "Science-first approach — no fads, no gimmicks",
  "Built for professionals with demanding schedules",
  "No subscriptions required to start",
  "Privacy-first — your data stays yours",
  "Designed for long-term sustainability",
  "Indian food database with region-specific ingredients",
];

export default function Features() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-emerald-50/60 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-50/40 rounded-full blur-[100px] -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Everything you need, nothing you don't
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              Features built for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                precision nutrition
              </span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-10">
              GoalBite combines metabolic science with modern AI to deliver the most accurate, personalized nutrition guidance available — without the noise.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup" className="flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold shadow-lg transition-all hover:-translate-y-0.5">
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/how-it-works" className="px-8 py-4 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-full font-semibold transition-all">
                See How It Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Metric Strip */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
            >
              <m.icon className="w-5 h-5 text-emerald-500 mb-3" />
              <div className="text-2xl font-bold text-slate-900 mb-0.5">{m.value}</div>
              <div className="text-xs font-semibold text-slate-500">{m.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="px-6 lg:px-12 py-16 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Core Capabilities</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Six pillars of precision nutrition</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Every feature is purpose-built — not tacked on. Together they form a complete, evidence-based nutrition system.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white border border-slate-100 rounded-3xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${f.color}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5">{f.desc}</p>
                <ul className="space-y-2">
                  {f.bullets.map(b => (
                    <li key={b} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Macro Tracking Deep-Dive */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Macro Tracking</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">Know exactly what you're eating — every gram counts</h2>
            <p className="text-slate-500 leading-relaxed mb-8">GoalBite goes beyond calories. It tracks protein, carbohydrates, and fats with accuracy derived from a curated food database aligned with real-world serving sizes.</p>
            <ul className="space-y-4">
              {[
                "Protein, carbs, fats displayed as daily progress bars",
                "Visual calorie ring shows remaining vs consumed",
                "Saved meal plans auto-populate macro totals",
                "Manual ingredient logging with gram-level precision",
                "Weekly macro adherence score to identify patterns",
              ].map(point => (
                <li key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span className="text-sm text-slate-600 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-100/80">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Today's Overview</p>
                  <p className="text-2xl font-bold text-slate-900 mt-0.5">1,284 / 1,840 kcal</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
              <div className="space-y-5">
                {[
                  { label: "Protein", current: 112, goal: 180, color: "bg-indigo-500" },
                  { label: "Carbs", current: 145, goal: 200, color: "bg-amber-400" },
                  { label: "Fats", current: 38, goal: 65, color: "bg-rose-400" },
                ].map(m => (
                  <div key={m.label}>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-700">{m.label}</span>
                      <span className="text-slate-400">{m.current}g / {m.goal}g</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${m.color}`} style={{ width: `${(m.current / m.goal) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-3 gap-3 text-center">
                {[{ v: "3.2L", l: "Water" }, { v: "72.4kg", l: "Weight" }, { v: "8 days", l: "Streak" }].map(s => (
                  <div key={s.l} className="bg-slate-50 rounded-xl py-3 px-2">
                    <div className="text-base font-bold text-slate-900">{s.v}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why GoalBite */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Why teams and individuals choose GoalBite</h2>
          <p className="text-slate-500 text-lg">We built this for people who treat nutrition like a performance variable — not a chore.</p>
        </div>
        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
          {usps.map((u, i) => (
            <motion.div key={u} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-5 py-4 shadow-sm">
              <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="text-sm font-medium text-slate-700">{u}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto relative rounded-[3rem] overflow-hidden bg-slate-900 px-6 py-20 text-center shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 mix-blend-overlay" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-400/30 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to unlock all features?</h2>
            <p className="text-slate-300 mb-8 leading-relaxed">Start free. Upgrade when you want more.</p>
            <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-full font-bold shadow-xl hover:-translate-y-0.5 transition-all">
              Create Free Account <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
