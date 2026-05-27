import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5, ease: "easeOut" } }),
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: "By accessing or using GoalBite (the 'Service'), you agree to be bound by these Terms of Service ('Terms'). If you do not agree to these Terms, you may not access or use the Service. These Terms apply to all visitors, users, and others who access or use GoalBite.",
  },
  {
    title: "2. Description of Service",
    content: "GoalBite is a precision nutrition web application that provides personalized calorie and macro targets, AI-generated meal plans, and progress tracking tools based on user-provided body metrics and goals. GoalBite is intended as an informational and organizational tool and does not constitute medical advice.",
  },
  {
    title: "3. Medical Disclaimer",
    content: "GoalBite is not a medical service. The nutritional information, calorie targets, and meal plans provided by GoalBite are for informational and organizational purposes only and do not constitute medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider, physician, or registered dietitian before making significant changes to your diet, especially if you have a medical condition, are pregnant, or are taking medications. GoalBite assumes no responsibility or liability for any health outcomes resulting from your use of the Service.",
  },
  {
    title: "4. User Accounts",
    content: "To use GoalBite, you must create an account using a valid email address and OTP verification. You are responsible for maintaining the security of your account and for all activities that occur under your account. You must immediately notify GoalBite of any unauthorized use of your account. You must be at least 13 years of age to use the Service. Accounts are for individual use only — you may not share your account credentials with others.",
  },
  {
    title: "5. User Content",
    content: "You retain ownership of all content you submit to GoalBite, including body metrics, food preferences, and progress logs ('User Content'). By submitting User Content, you grant GoalBite a non-exclusive, worldwide, royalty-free license to use, store, and process that content solely for the purpose of providing the Service to you. You are responsible for ensuring that your User Content is accurate and does not violate the rights of any third party.",
  },
  {
    title: "6. Prohibited Uses",
    content: "You agree not to: (a) use GoalBite for any unlawful purpose; (b) attempt to gain unauthorized access to any part of the Service or its related systems; (c) reverse engineer, decompile, or disassemble any part of the Service; (d) use the Service to transmit harmful, offensive, or disruptive content; (e) create multiple accounts or use automated means to access the Service; (f) misrepresent your identity or affiliation; (g) use the Service in any manner that could disable, overburden, or impair the Service.",
  },
  {
    title: "7. Subscription and Payments",
    content: "GoalBite offers a free tier and a Premium subscription (currently ₹299/month). Premium subscriptions are billed monthly via Razorpay. By subscribing, you authorize GoalBite to charge the applicable subscription fee to your chosen payment method. Subscriptions renew automatically unless cancelled before the renewal date. You may cancel your subscription at any time from your account settings. No refunds are provided for the current billing period upon cancellation. GoalBite reserves the right to modify pricing with at least 30 days' notice.",
  },
  {
    title: "8. Intellectual Property",
    content: "GoalBite and its original content, features, and functionality are owned by GoalBite and are protected by applicable intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of the Service or its content without express written permission. The GoalBite name, logo, and product design are trademarks of GoalBite.",
  },
  {
    title: "9. Disclaimer of Warranties",
    content: "GoalBite is provided 'as is' and 'as available' without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. GoalBite does not warrant that the Service will be uninterrupted, error-free, completely secure, or that calorie and macro calculations will be perfectly accurate for every individual.",
  },
  {
    title: "10. Limitation of Liability",
    content: "To the maximum extent permitted by applicable law, GoalBite shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of data, loss of profits, or personal injury, arising from your use of or inability to use the Service. GoalBite's total liability to you for any claim arising from these Terms or the Service shall not exceed the amount you paid to GoalBite in the 12 months preceding the claim.",
  },
  {
    title: "11. Termination",
    content: "GoalBite reserves the right to suspend or terminate your account at any time if you violate these Terms, engage in fraudulent activity, or for any other reason at our sole discretion. Upon termination, your right to use the Service will cease immediately. You may delete your account at any time by contacting us at support@goalbite.app.",
  },
  {
    title: "12. Changes to Terms",
    content: "GoalBite reserves the right to modify these Terms at any time. When we make material changes, we will notify you by email or by displaying a notice in the Service at least 14 days before the changes take effect. Continued use of the Service after the effective date constitutes your acceptance of the revised Terms.",
  },
  {
    title: "13. Governing Law",
    content: "These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of GoalBite shall be resolved exclusively in the courts of India.",
  },
  {
    title: "14. Contact",
    content: "If you have questions about these Terms, please contact us at: legal@goalbite.app. GoalBite, India.",
  },
];

export default function Terms() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-28 px-6 lg:px-12 bg-slate-50/50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <FileText className="w-7 h-7 text-slate-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4">Terms of Service</h1>
            <p className="text-slate-500 mb-4">Last updated: May 27, 2025</p>
            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Please read these Terms carefully before using GoalBite. They govern your use of our service and explain our mutual rights and obligations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Key Points */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-amber-50 border border-amber-100 rounded-2xl p-6 mb-12">
            <h3 className="font-bold text-amber-900 mb-3 text-sm uppercase tracking-wide">Key Points</h3>
            <ul className="space-y-2">
              {[
                "GoalBite does not provide medical advice — consult a healthcare professional.",
                "You must be at least 13 years of age to use GoalBite.",
                "Premium subscriptions renew monthly and can be cancelled any time.",
                "Your data is yours — we only use it to provide the service.",
                "GoalBite is provided 'as is' without warranties of specific results.",
              ].map(point => (
                <li key={point} className="flex items-start gap-2 text-sm text-amber-800">
                  <span className="text-amber-500 mt-0.5 font-bold">•</span> {point}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-10">
            {sections.map((section, si) => (
              <motion.div key={section.title} custom={si} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <h2 className="text-xl font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">{section.title}</h2>
                <p className="text-sm text-slate-500 leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-500">Legal questions? Email us at <a href="mailto:legal@goalbite.app" className="text-emerald-600 font-medium hover:underline">legal@goalbite.app</a></p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
