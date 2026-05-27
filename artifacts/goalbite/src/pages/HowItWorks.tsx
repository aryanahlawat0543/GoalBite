import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  UserCircle, SlidersHorizontal, Brain, BarChart3, ArrowRight,
  CheckCircle, ChevronRight, Salad, Target, Activity
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }),
};

const steps = [
  {
    number: "01",
    icon: UserCircle,
    color: "bg-violet-50 text-violet-600 border-violet-200",
    gradient: "from-violet-500/10 to-violet-500/5",
    title: "Build your metabolic profile",
    subtitle: "Takes less than 2 minutes",
    desc: "Enter your body stats — age, gender, height, weight, and activity level. GoalBite uses this to calculate your precise TDEE (Total Daily Energy Expenditure) using the Mifflin–St Jeor formula — the same standard used by registered dietitians.",
    details: [
      "Age, gender, height, and weight inputs",
      "5-level activity selector (sedentary to very active)",
      "Instant BMR + TDEE calculation",
      "Updates automatically when you log weight changes",
    ],
  },
  {
    number: "02",
    icon: Target,
    color: "bg-rose-50 text-rose-600 border-rose-200",
    gradient: "from-rose-500/10 to-rose-500/5",
    title: "Set your nutrition goal",
    subtitle: "Precision targeting",
    desc: "Choose between fat loss, muscle gain, or maintenance. GoalBite adjusts your calorie and macro targets based on established dietary science — not generic templates.",
    details: [
      "Fat loss: 300–500 kcal deficit with high protein",
      "Muscle gain: 200–300 kcal surplus with carb boost",
      "Maintenance: exact TDEE with balanced macros",
      "Macro percentages shown in real-time as you select",
    ],
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    color: "bg-amber-50 text-amber-600 border-amber-200",
    gradient: "from-amber-500/10 to-amber-500/5",
    title: "Configure food preferences",
    subtitle: "Fully personalized",
    desc: "Tell GoalBite what you can and can't eat. Whether vegetarian, vegan, Jain, or unrestricted — and pick your preferred ingredients from our 120+ food database.",
    details: [
      "Dietary mode: All / Vegetarian / Vegan / Jain",
      "Ingredient whitelist selector with search",
      "Portion size preferences",
      "Saved as default for future plan generation",
    ],
  },
  {
    number: "04",
    icon: Brain,
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    gradient: "from-emerald-500/10 to-emerald-500/5",
    title: "Generate your meal plan",
    subtitle: "AI precision, one click",
    desc: "Hit Generate and GoalBite produces a full day's meal plan — breakfast, lunch, snack, and dinner — with exact gram quantities calibrated to your macro targets.",
    details: [
      "3–5 meals structured across the day",
      "Gram-level portion sizes for every ingredient",
      "Total macros and calories shown per meal",
      "Regenerate any meal individually if needed",
    ],
  },
  {
    number: "05",
    icon: BarChart3,
    color: "bg-cyan-50 text-cyan-600 border-cyan-200",
    gradient: "from-cyan-500/10 to-cyan-500/5",
    title: "Track, improve, repeat",
    subtitle: "Continuous optimization",
    desc: "Log your weight and water daily. GoalBite tracks trends over time and surfaces insights that help you stay on course — or adjust your targets as your body adapts.",
    details: [
      "Daily weight + hydration logging",
      "Interactive 14-day (or 90-day) progress charts",
      "Weekly adherence summaries",
      "Automatic calorie adjustment suggestions",
    ],
  },
];

const faqs = [
  { q: "How accurate is the calorie calculation?", a: "GoalBite uses the Mifflin–St Jeor equation, validated across thousands of clinical studies as the most accurate BMR predictor for most adults. Results are within 5–10% of metabolic testing." },
  { q: "Do I need to count calories manually?", a: "No. GoalBite generates structured meal plans that automatically hit your targets. You follow the plan — not a spreadsheet." },
  { q: "Can I generate a new plan every day?", a: "Yes. Free users get daily plan generation. Premium users get unlimited saved plans to build a library of meals they enjoy." },
  { q: "Is the food database Indian-food friendly?", a: "Absolutely. Our database includes dals, sabzis, roti, rice dishes, paneer, and other staples specifically for South Asian dietary patterns." },
  { q: "What happens if I miss a day of logging?", a: "Nothing. GoalBite is designed for consistency over perfection. Gaps in your log are fine — your trends will still be meaningful over time." },
];

export default function HowItWorks() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50/60 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Your journey in 5 steps
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              From setup to results in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                under 5 minutes
              </span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-10">
              GoalBite is designed for people with busy lives. Setup is fast, science-backed, and completely guided — no nutrition knowledge required.
            </p>
            <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold shadow-lg transition-all hover:-translate-y-0.5">
              Start Your Setup <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Progress Indicator */}
      <section className="px-6 lg:px-12 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-5 h-0.5 bg-slate-100 -z-10" />
            {steps.map((s, i) => (
              <div key={s.number} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white border-2 border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700 shadow-sm">
                  {s.number}
                </div>
                <span className="text-xs text-slate-400 font-medium hidden sm:block">{s.title.split(" ").slice(0, 2).join(" ")}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-5xl mx-auto space-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="flex items-center gap-4 mb-5">
                  <div className="text-5xl font-black text-slate-100 select-none">{step.number}</div>
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${step.color}`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">{step.subtitle}</p>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-6">{step.desc}</p>
                <ul className="space-y-3">
                  {step.details.map(d => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <ChevronRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`bg-gradient-to-br ${step.gradient} border border-slate-100 rounded-3xl p-10 flex items-center justify-center min-h-[220px] ${i % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <div className="text-center">
                  <div className={`w-20 h-20 rounded-3xl border mx-auto flex items-center justify-center mb-4 ${step.color}`}>
                    <step.icon className="w-10 h-10" />
                  </div>
                  <p className="text-sm font-semibold text-slate-600">Step {step.number}</p>
                  <p className="text-xs text-slate-400 mt-1">{step.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Common questions</h2>
            <p className="text-slate-500">Answers to what people ask before getting started.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                <h4 className="font-semibold text-slate-900 mb-2">{faq.q}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto relative rounded-[3rem] overflow-hidden bg-slate-900 px-6 py-20 text-center shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 mix-blend-overlay" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-400/30 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10">
            <Salad className="w-12 h-12 text-emerald-400 mx-auto mb-5" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to get started?</h2>
            <p className="text-slate-300 mb-8">Set up your profile in 2 minutes and get your first meal plan today.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup" className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold shadow-xl hover:-translate-y-0.5 transition-all">
                Create Free Account
              </Link>
              <Link href="/pricing" className="px-8 py-4 border border-slate-700 text-white hover:bg-slate-800 rounded-full font-semibold transition-all">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
