import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, Tag } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5, ease: "easeOut" } }),
};

const categories = ["All", "Nutrition Science", "Meal Planning", "Fat Loss", "Muscle Gain", "Lifestyle"];

const featured = {
  tag: "Nutrition Science",
  readTime: "8 min read",
  date: "May 18, 2025",
  title: "Why TDEE Is the Only Calorie Number That Actually Matters",
  excerpt: "BMR is just a baseline. Your Total Daily Energy Expenditure — which accounts for everything from gym sessions to desk fidgeting — is the true target for precision nutrition. Here's how to calculate and use it.",
  author: "GoalBite Team",
  avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team&backgroundColor=e2e8f0",
  gradient: "from-emerald-50 to-cyan-50",
};

const posts = [
  {
    tag: "Fat Loss",
    readTime: "6 min read",
    date: "May 10, 2025",
    title: "Protein First: The One Rule That Simplifies Fat Loss",
    excerpt: "Hitting your protein target consistently does more for body composition than any fat-loss supplement or cardio protocol. The science is surprisingly clear.",
    author: "GoalBite Team",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team2&backgroundColor=f1f5f9",
    color: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    tag: "Meal Planning",
    readTime: "5 min read",
    date: "Apr 28, 2025",
    title: "How to Build a Week of Meals Without Overthinking It",
    excerpt: "Meal prep paralysis is real. Here's a repeatable framework for structuring a week of nutrition that actually gets cooked and eaten.",
    author: "GoalBite Team",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team3&backgroundColor=fef3c7",
    color: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    tag: "Muscle Gain",
    readTime: "7 min read",
    date: "Apr 15, 2025",
    title: "The Lean Bulk: How Much Calorie Surplus Is Enough?",
    excerpt: "More is not more when it comes to bulking calories. The sweet spot for muscle gain with minimal fat accumulation is narrower than most people think.",
    author: "GoalBite Team",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team4&backgroundColor=ede9fe",
    color: "bg-violet-50 text-violet-600 border-violet-100",
  },
  {
    tag: "Nutrition Science",
    readTime: "9 min read",
    date: "Apr 5, 2025",
    title: "Carbs Are Not the Enemy: A Definitive Guide to Carbohydrate Timing",
    excerpt: "Carbohydrate fear is one of the most widespread nutrition myths. Here's what the evidence actually says about when and how much to eat.",
    author: "GoalBite Team",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team5&backgroundColor=d1fae5",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    tag: "Lifestyle",
    readTime: "4 min read",
    date: "Mar 22, 2025",
    title: "Eating Well as a Software Engineer: A High-Performer's Nutrition Template",
    excerpt: "Long hours, sedentary work, and erratic schedules make nutrition hard for engineers. Here's a template that actually works with the job.",
    author: "GoalBite Team",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team6&backgroundColor=e0f2fe",
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
  },
  {
    tag: "Fat Loss",
    readTime: "5 min read",
    date: "Mar 10, 2025",
    title: "Why Your Weight Loss Plateau Is Expected — And How to Break It",
    excerpt: "Metabolic adaptation is real. As you lose weight, your TDEE drops. Here's how to identify, accept, and overcome the inevitable stall.",
    author: "GoalBite Team",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=team7&backgroundColor=ffe4e6",
    color: "bg-rose-50 text-rose-600 border-rose-100",
  },
];

export default function Blog() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50/60 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              The GoalBite Journal
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              Nutrition intelligence,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                clearly explained
              </span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Evidence-based articles on nutrition science, meal planning, and building sustainable habits — without the noise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  i === 0
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className={`bg-gradient-to-br ${featured.gradient} border border-slate-100 rounded-3xl p-8 lg:p-12 shadow-sm hover:shadow-md transition-all group cursor-pointer`}>
            <div className="grid lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3 mb-5">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200">{featured.tag}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400"><Clock className="w-3 h-3" />{featured.readTime}</span>
                  <span className="text-xs text-slate-400">{featured.date}</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-emerald-700 transition-colors">{featured.title}</h2>
                <p className="text-slate-500 leading-relaxed mb-6 text-base">{featured.excerpt}</p>
                <div className="flex items-center gap-3">
                  <img src={featured.avatar} alt="" className="w-8 h-8 rounded-full border border-slate-200 bg-slate-100" />
                  <span className="text-sm font-medium text-slate-600">{featured.author}</span>
                  <span className="text-emerald-600 text-sm font-semibold flex items-center gap-1 ml-auto group-hover:translate-x-1 transition-transform">
                    Read article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div className="lg:col-span-2 hidden lg:flex items-center justify-center">
                <div className="w-full aspect-square max-w-[260px] rounded-3xl bg-white/70 border border-white shadow-xl flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="text-5xl font-black text-emerald-500 mb-2">TDEE</div>
                    <div className="text-xs text-slate-500 font-medium">Total Daily Energy Expenditure</div>
                    <div className="mt-4 text-3xl font-bold text-slate-900">2,340</div>
                    <div className="text-xs text-slate-400">kcal / day</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="px-6 lg:px-12 py-12">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Recent articles</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.div key={post.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${post.color}`}>{post.tag}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400 ml-auto"><Clock className="w-3 h-3" />{post.readTime}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-3 leading-snug group-hover:text-emerald-700 transition-colors flex-1">{post.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img src={post.avatar} alt="" className="w-7 h-7 rounded-full border border-slate-200 bg-slate-100" />
                  <span className="text-xs text-slate-400 flex-1">{post.date}</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 lg:px-12 py-20 bg-slate-50/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Get new articles in your inbox</h2>
          <p className="text-slate-500 mb-8">One email per week. Evidence-based. No spam, ever.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 px-4 py-3 rounded-full border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent"
            />
            <button className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-sm font-semibold transition-all whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
