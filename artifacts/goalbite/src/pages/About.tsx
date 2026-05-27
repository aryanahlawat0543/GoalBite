import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, Target, Brain, Leaf, ArrowRight, Star, Users, Zap } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }),
};

const values = [
  {
    icon: Brain,
    color: "bg-violet-50 text-violet-600 border-violet-100",
    title: "Science over trends",
    desc: "We don't chase fads. Every feature in GoalBite is grounded in peer-reviewed nutrition science. No detox teas. No miracle macros. Just metabolic reality.",
  },
  {
    icon: Target,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    title: "Precision over approximation",
    desc: "Rounding your macros to the nearest 50g doesn't cut it. GoalBite targets exact calorie and macro values calibrated to your specific body and goal.",
  },
  {
    icon: Heart,
    color: "bg-rose-50 text-rose-600 border-rose-100",
    title: "Sustainability over extremes",
    desc: "Crash diets don't work. GoalBite is built for lasting behavior change — modest deficits, realistic targets, and flexible food preferences.",
  },
  {
    icon: Leaf,
    color: "bg-teal-50 text-teal-600 border-teal-100",
    title: "Simplicity over clutter",
    desc: "Nutrition apps usually overwhelm. GoalBite strips away noise to give you exactly what you need to make one good decision per day.",
  },
];

const stats = [
  { value: "120+", label: "Food ingredients" },
  { value: "5-min", label: "Average setup time" },
  { value: "3", label: "Nutrition goals supported" },
  { value: "4", label: "Dietary modes" },
];

const timeline = [
  { year: "2023", event: "Idea born from personal frustration", desc: "The founder, a software engineer and fitness enthusiast, couldn't find a nutrition app that was both accurate and distraction-free." },
  { year: "2024 Q1", event: "First prototype built", desc: "A minimal web app with TDEE calculation and a basic meal generator — built in React over a weekend." },
  { year: "2024 Q3", event: "AI meal generation added", desc: "Integrated a curated food database with portion-optimized generation logic based on macro targets." },
  { year: "2024 Q4", event: "Progress tracking launched", desc: "Weight, water, and macro charts added. Real users began onboarding and sharing feedback." },
  { year: "2025", event: "GoalBite v1 publicly launched", desc: "Full product: OTP auth, premium subscriptions, Admin panel, and the full suite of features available today." },
];

export default function About() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-emerald-50/50 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-50/40 rounded-full blur-[100px] -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              Our story
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              Built by someone who{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                lived the problem
              </span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
              GoalBite started as a personal tool. It became a product when friends asked for the same thing. Today it's a precision nutrition platform for professionals who demand results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 lg:px-12 pb-20">
        <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-center bg-white border border-slate-100 rounded-2xl py-7 px-4 shadow-sm">
              <div className="text-3xl font-black text-slate-900 mb-1">{s.value}</div>
              <div className="text-sm text-slate-500 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Our Mission</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Make precision nutrition accessible to everyone
            </h2>
            <p className="text-slate-500 leading-relaxed mb-6">
              Professional nutritionists charge ₹2,000–₹10,000 per month. GoalBite delivers the same level of personalization — metabolic profiling, macro targeting, and meal planning — for anyone with a smartphone.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8">
              We believe that knowing exactly what to eat shouldn't be a privilege. It should be a baseline. GoalBite is our bet that software can democratize what was once only available to elite athletes and high-net-worth individuals.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i + 10}&backgroundColor=e2e8f0`} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Used by <span className="font-bold text-slate-900">health-conscious professionals</span> across India</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg">GoalBite</p>
                  <p className="text-sm text-slate-500">Precision Nutrition Platform</p>
                </div>
              </div>
              <blockquote className="text-slate-700 leading-relaxed italic text-base border-l-4 border-emerald-200 pl-5 mb-6">
                "I was tired of nutrition apps that either overwhelmed me with data or gave me oversimplified advice. I wanted something that treated me like a rational adult who could handle precision — and act on it."
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                  <img src="https://api.dicebear.com/7.x/notionists/svg?seed=founder&backgroundColor=f1f5f9" alt="Founder" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Aryan Ahlawat</p>
                  <p className="text-xs text-slate-400">Founder, GoalBite</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">What We Believe</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our guiding principles</h2>
            <p className="text-slate-500 max-w-xl mx-auto">These aren't marketing copy. They're the actual constraints we apply when making every product decision.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-md transition-all group">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${v.color}`}>
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">The Journey</p>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">How GoalBite was built</h2>
            <p className="text-slate-500">From a personal frustration to a real product — here's the honest timeline.</p>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200" />
            <div className="space-y-8">
              {timeline.map((t, i) => (
                <motion.div key={t.year} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                  className="flex gap-8 pl-16 relative">
                  <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-white border-2 border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700 shadow-sm flex-shrink-0">
                    <div className="text-center leading-tight">
                      {t.year.replace(" ", "\n").split(/\s/).map((w, j) => <div key={j}>{w}</div>)}
                    </div>
                  </div>
                  <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex-1">
                    <h4 className="font-bold text-slate-900 mb-1">{t.event}</h4>
                    <p className="text-sm text-slate-500">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto relative rounded-[3rem] overflow-hidden bg-slate-900 px-6 py-20 text-center shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 mix-blend-overlay" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-400/30 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10">
            <Star className="w-10 h-10 text-amber-400 mx-auto mb-5" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Join us in redefining nutrition</h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">Try GoalBite free. No credit card. No calorie-counting obsession. Just precision nutrition built for real life.</p>
            <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-full font-bold shadow-xl hover:-translate-y-0.5 transition-all">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
