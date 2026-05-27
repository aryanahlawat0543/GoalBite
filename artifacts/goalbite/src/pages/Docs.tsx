import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Book, Terminal, ChevronRight, Search, UserCircle, Brain,
  BarChart3, Settings, HelpCircle, ArrowRight, Leaf
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5, ease: "easeOut" } }),
};

const guides = [
  { icon: UserCircle, color: "bg-violet-50 text-violet-600 border-violet-100", title: "Getting Started", desc: "Create your account, set up your profile, and generate your first meal plan in under 5 minutes.", tag: "Beginner" },
  { icon: Brain, color: "bg-emerald-50 text-emerald-600 border-emerald-100", title: "Using the Diet Planner", desc: "Learn how to configure ingredients, set dietary modes, and generate precision meal plans.", tag: "Core" },
  { icon: BarChart3, color: "bg-cyan-50 text-cyan-600 border-cyan-100", title: "Progress Tracking", desc: "How to log weight, water, and meals — and understand the charts and weekly trends.", tag: "Core" },
  { icon: Settings, color: "bg-amber-50 text-amber-600 border-amber-100", title: "Profile & Preferences", desc: "Updating your body metrics, dietary preferences, and notification settings.", tag: "Settings" },
  { icon: Terminal, color: "bg-slate-50 text-slate-600 border-slate-200", title: "API Reference (Beta)", desc: "Programmatic access to your nutrition data — for developers and power users on the Premium plan.", tag: "Advanced" },
  { icon: HelpCircle, color: "bg-rose-50 text-rose-600 border-rose-100", title: "Troubleshooting", desc: "Common issues, OTP delivery problems, and how to contact support.", tag: "Support" },
];

const faqs = [
  {
    q: "How do I create an account?",
    a: "Click 'Get Started' on the homepage. Enter your email — you'll receive a one-time password (OTP) to your inbox. Verify it and your account is live. No password required.",
  },
  {
    q: "How is my calorie target calculated?",
    a: "GoalBite uses the Mifflin–St Jeor equation to compute your Basal Metabolic Rate (BMR), then applies an activity multiplier to get your Total Daily Energy Expenditure (TDEE). Your goal (fat loss, muscle gain, maintenance) then applies a calorie offset to produce your final daily target.",
  },
  {
    q: "Can I change my dietary preferences after sign-up?",
    a: "Yes. Go to your Profile page at any time to update your dietary mode (All / Vegetarian / Vegan / Jain), ingredient preferences, and body metrics. Meal plans generated after the change will reflect your new settings.",
  },
  {
    q: "Why didn't I receive an OTP email?",
    a: "First, check your spam/junk folder. OTPs expire after 5 minutes — request a new one if it's expired. If you still don't receive it, the demo environment may have email delivery disabled. Contact support at support@goalbite.app.",
  },
  {
    q: "What is the difference between Free and Premium?",
    a: "Free users get daily plan generation, basic macro tracking, 14-day progress history, and access to the food database. Premium adds unlimited saved plans, ingredient-level logging, 90-day history, advanced analytics, PDF/CSV exports, and API access.",
  },
  {
    q: "How do I upgrade to Premium?",
    a: "Go to the Pricing page or click 'Upgrade' in your dashboard. GoalBite uses Razorpay for secure payments — the subscription is ₹299/month and can be cancelled at any time.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. Your profile and nutrition data is stored in Firebase (Google Cloud), with authentication through OTP. We do not sell or share your personal data with third parties. See our Privacy Policy for full details.",
  },
  {
    q: "Can I export my data?",
    a: "Premium users can export progress data as CSV or PDF from the Progress page. We're working on a full data export feature for all user data.",
  },
];

const quickstart = [
  { step: "1", title: "Sign up with email", desc: "Enter your email and verify with OTP — no password needed." },
  { step: "2", title: "Complete your profile", desc: "Add your height, weight, age, activity level, and dietary goal." },
  { step: "3", title: "Configure preferences", desc: "Set your dietary mode and preferred ingredients from the food database." },
  { step: "4", title: "Generate your first plan", desc: "Hit 'Generate Plan' in the Diet Planner and get your macro-calibrated meal plan." },
  { step: "5", title: "Log and track daily", desc: "Log weight and water every day. View your trends in the Progress tab." },
];

export default function Docs() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-28 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50/60 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              <Book className="w-3.5 h-3.5" /> Documentation
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              GoalBite{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                User Guide
              </span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-8">
              Everything you need to get the most out of GoalBite — from first setup to advanced analytics.
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search documentation..."
                className="w-full pl-11 pr-4 py-3.5 rounded-full border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent shadow-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="px-6 lg:px-12 py-16 bg-slate-50/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Quick start</h2>
            <p className="text-slate-500">Up and running in 5 steps.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute left-[calc(10%-1px)] top-6 bottom-6 w-0.5 bg-slate-200" />
            <div className="space-y-4 lg:pl-20">
              {quickstart.map((s, i) => (
                <motion.div key={s.step} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                  className="relative bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-4">
                  <div className="hidden lg:flex absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border-2 border-emerald-200 items-center justify-center text-xs font-bold text-emerald-700 shadow-sm flex-shrink-0">
                    {s.step}
                  </div>
                  <div className="lg:hidden w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700 flex-shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-0.5">{s.title}</h4>
                    <p className="text-sm text-slate-500">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="text-center mt-10">
            <Link href="/signup" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-sm font-semibold transition-all">
              Get Started Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Guides & reference</h2>
            <p className="text-slate-500">Detailed documentation for every part of GoalBite.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((g, i) => (
              <motion.div key={g.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${g.color}`}>
                    <g.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full">{g.tag}</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">{g.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{g.desc}</p>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 group-hover:gap-2 transition-all">
                  Read guide <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">FAQ</p>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Frequently asked questions</h2>
            <p className="text-slate-500">If your question isn't answered here, email us at <a href="mailto:support@goalbite.app" className="text-emerald-600 hover:underline">support@goalbite.app</a>.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                <h4 className="font-semibold text-slate-900 mb-2 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  {faq.q}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed pl-6">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 lg:px-12 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <Leaf className="w-10 h-10 text-emerald-500 mx-auto mb-5" />
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Still need help?</h2>
          <p className="text-slate-500 mb-6">Our support team is available via email. We respond within 24 hours.</p>
          <a href="mailto:support@goalbite.app"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-sm font-semibold transition-all">
            Contact Support <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PublicLayout>
  );
}
