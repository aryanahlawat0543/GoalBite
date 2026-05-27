import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Heart, Brain, Zap, Globe, Mail, MapPin } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }),
};

const values = [
  { icon: Brain, color: "bg-violet-50 text-violet-600 border-violet-100", title: "Intellectual curiosity", desc: "We read studies. We question assumptions. We update our beliefs when the evidence changes." },
  { icon: Zap, color: "bg-amber-50 text-amber-600 border-amber-100", title: "Bias for action", desc: "Shipping something imperfect beats planning something perfect indefinitely." },
  { icon: Heart, color: "bg-rose-50 text-rose-600 border-rose-100", title: "User empathy", desc: "Every feature decision starts with a real problem a real user has." },
  { icon: Globe, color: "bg-emerald-50 text-emerald-600 border-emerald-100", title: "Remote-friendly", desc: "We're async-first. You should be able to do great work from anywhere." },
];

const openRoles: { title: string; team: string; type: string; location: string }[] = [];

const perks = [
  "Fully remote work",
  "Flexible working hours",
  "Health-conscious team culture",
  "Access to all GoalBite Premium features",
  "Learning & development budget",
  "Equity participation (future hires)",
];

export default function Careers() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50/60 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              We're hiring (soon)
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              Help us build the future of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                precision nutrition
              </span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
              GoalBite is a small, focused team building software that helps people eat better. We're looking for curious, driven individuals who care about both great engineering and great nutrition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 lg:px-12 py-16 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Culture</p>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">What we value in people</h2>
            <p className="text-slate-500">Skills can be learned. These dispositions can't.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div key={v.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-md transition-all">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${v.color}`}>
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Open Positions</p>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Current openings</h2>
            <p className="text-slate-500">We hire when the right person appears — not to fill a quota.</p>
          </div>

          {openRoles.length === 0 ? (
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-center bg-slate-50 border border-slate-100 border-dashed rounded-3xl py-20 px-8">
              <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-6 shadow-sm">
                <MapPin className="w-7 h-7 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No open roles right now</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">We're a small team. When we do hire, we'll post here first. In the meantime, you can send us a speculative application.</p>
              <a href="mailto:careers@goalbite.app"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold text-sm transition-all">
                <Mail className="w-4 h-4" />
                Send a speculative application
              </a>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {openRoles.map((role, i) => (
                <motion.div key={role.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                  className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-all flex items-center justify-between group cursor-pointer">
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{role.title}</h3>
                    <div className="flex gap-3 mt-1.5">
                      <span className="text-xs text-slate-400">{role.team}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs text-slate-400">{role.type}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs text-slate-400">{role.location}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Perks */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Benefits</p>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">What working here looks like</h2>
            <p className="text-slate-500 leading-relaxed mb-8">We're early-stage, so we can't offer the perks of a FAANG company. What we can offer is meaningful work, autonomy, and a product that people actually use to improve their lives.</p>
            <ul className="space-y-3">
              {perks.map(perk => (
                <li key={perk} className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  {perk}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-lg">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Stay in the loop</h3>
              <p className="text-sm text-slate-500 mb-6">Drop your email and we'll reach out when a role opens that might suit you.</p>
              <div className="space-y-3">
                <input type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                <input type="email" placeholder="Your email" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white">
                  <option value="">I'm interested in...</option>
                  <option>Engineering</option>
                  <option>Product / Design</option>
                  <option>Nutrition / Content</option>
                  <option>Growth / Marketing</option>
                  <option>Other</option>
                </select>
                <button className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-all">
                  Notify Me
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PublicLayout>
  );
}
