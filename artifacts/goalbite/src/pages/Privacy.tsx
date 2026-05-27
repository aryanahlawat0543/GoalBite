import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5, ease: "easeOut" } }),
};

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      {
        heading: "1.1 Information You Provide",
        text: "When you create an account or use GoalBite, we collect information you provide directly to us, including: your email address (used for OTP authentication), body metrics (height, weight, age, gender, activity level), dietary preferences and goals, food logs and meal plans you generate or save, and weight and hydration entries you log.",
      },
      {
        heading: "1.2 Information Collected Automatically",
        text: "When you access GoalBite, we may automatically collect certain information about your device and usage, including browser type, IP address, pages visited, time spent on pages, and referring URLs. This information is used solely for analytics and to improve the service.",
      },
      {
        heading: "1.3 Payment Information",
        text: "If you subscribe to GoalBite Premium, payment processing is handled by Razorpay. GoalBite does not store, process, or have access to your complete payment card details. Razorpay's privacy policy governs the handling of your payment information.",
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      {
        heading: "2.1 To Provide the Service",
        text: "We use your profile data (height, weight, age, activity level, goal) to calculate your calorie targets and macro recommendations. We use your dietary preferences to generate personalized meal plans. We use your progress logs to display charts and trends.",
      },
      {
        heading: "2.2 To Communicate With You",
        text: "We use your email address to send OTP authentication codes, account-related notifications, and, with your consent, product updates and newsletters.",
      },
      {
        heading: "2.3 To Improve GoalBite",
        text: "We may use aggregated, anonymized data about how users interact with GoalBite to improve features, fix bugs, and guide product decisions. This data is never linked back to individual users.",
      },
    ],
  },
  {
    title: "3. Data Storage and Security",
    content: [
      {
        heading: "3.1 Where Your Data Is Stored",
        text: "GoalBite stores user data in Google Firebase (Firebase Authentication and Cloud Firestore), hosted on Google Cloud infrastructure. Firebase is a SOC 2 and ISO 27001 compliant platform.",
      },
      {
        heading: "3.2 Security Measures",
        text: "We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, loss, destruction, or alteration. These include HTTPS encryption for all data in transit, Firebase security rules for data access control, OTP-based authentication (no stored passwords), and regular security reviews.",
      },
      {
        heading: "3.3 Data Retention",
        text: "We retain your personal data for as long as your account is active. If you delete your account, we will delete or anonymize your personal data within 30 days, except where we are required to retain it for legal obligations.",
      },
    ],
  },
  {
    title: "4. Sharing of Information",
    content: [
      {
        heading: "4.1 We Do Not Sell Your Data",
        text: "GoalBite does not sell, rent, or trade your personal information to third parties for their marketing purposes.",
      },
      {
        heading: "4.2 Service Providers",
        text: "We may share your information with third-party service providers who assist us in operating GoalBite, including Google Firebase (data storage and authentication), Razorpay (payment processing), and SMTP providers (email delivery). These providers are contractually bound to use your information only to perform services on our behalf.",
      },
      {
        heading: "4.3 Legal Requirements",
        text: "We may disclose your information if required by law, court order, or government authority, or if we believe disclosure is necessary to protect the rights, property, or safety of GoalBite, our users, or the public.",
      },
    ],
  },
  {
    title: "5. Your Rights",
    content: [
      {
        heading: "5.1 Access and Portability",
        text: "You have the right to access the personal data we hold about you. Premium users can export their progress data as CSV or PDF from the Progress page.",
      },
      {
        heading: "5.2 Correction",
        text: "You can update your profile information, body metrics, and dietary preferences at any time from the Profile page.",
      },
      {
        heading: "5.3 Deletion",
        text: "You can request deletion of your account and all associated data by emailing privacy@goalbite.app. We will process your request within 30 days.",
      },
    ],
  },
  {
    title: "6. Cookies and Tracking",
    content: [
      {
        heading: "6.1 Essential Cookies",
        text: "GoalBite uses session cookies necessary for authentication and maintaining your logged-in state. These are required for the app to function and cannot be disabled.",
      },
      {
        heading: "6.2 Analytics",
        text: "We may use privacy-respecting analytics to understand how users navigate GoalBite. This data is aggregated and does not identify individuals.",
      },
    ],
  },
  {
    title: "7. Children's Privacy",
    content: [
      {
        heading: "",
        text: "GoalBite is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected information from a child under 13, please contact us immediately at privacy@goalbite.app.",
      },
    ],
  },
  {
    title: "8. Changes to This Policy",
    content: [
      {
        heading: "",
        text: "We may update this Privacy Policy from time to time. When we make significant changes, we will notify you by email and update the 'Last Updated' date at the top of this policy. Continued use of GoalBite after the effective date constitutes your acceptance of the updated policy.",
      },
    ],
  },
  {
    title: "9. Contact Us",
    content: [
      {
        heading: "",
        text: "If you have questions about this Privacy Policy or our privacy practices, please contact us at: privacy@goalbite.app. GoalBite, India.",
      },
    ],
  },
];

export default function Privacy() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative py-24 lg:py-28 px-6 lg:px-12 overflow-hidden bg-slate-50/50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Shield className="w-7 h-7 text-emerald-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4">Privacy Policy</h1>
            <p className="text-slate-500 mb-4">Last updated: May 27, 2025</p>
            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains what data GoalBite collects, how we use it, and the choices you have. We're committed to being transparent — if anything is unclear, please contact us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Summary Boxes */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 mb-12">
            <h3 className="font-bold text-emerald-900 mb-3 text-sm uppercase tracking-wide">Plain English Summary</h3>
            <ul className="space-y-2">
              {[
                "We collect only what's needed to run GoalBite.",
                "We never sell your data to third parties.",
                "Your nutrition data is yours — you can export or delete it at any time.",
                "We use Firebase (Google Cloud) for secure data storage.",
                "Payments are handled by Razorpay — we never see your card details.",
              ].map(point => (
                <li key={point} className="flex items-start gap-2 text-sm text-emerald-800">
                  <span className="text-emerald-500 mt-0.5 font-bold">✓</span> {point}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-12">
            {sections.map((section, si) => (
              <motion.div key={section.title} custom={si} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <h2 className="text-xl font-bold text-slate-900 mb-6 pb-3 border-b border-slate-100">{section.title}</h2>
                <div className="space-y-6">
                  {section.content.map((item, ci) => (
                    <div key={ci}>
                      {item.heading && <h3 className="font-semibold text-slate-800 mb-2 text-sm">{item.heading}</h3>}
                      <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-500">Questions? Email us at <a href="mailto:privacy@goalbite.app" className="text-emerald-600 font-medium hover:underline">privacy@goalbite.app</a></p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
