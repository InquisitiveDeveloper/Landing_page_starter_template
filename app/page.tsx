import Link from "next/link";
import { Zap, Shield, BarChart3, Puzzle, RefreshCw, Sparkles, Check, ArrowRight, Star, Rocket, UserPlus, Settings } from "lucide-react";
import { FaqItem } from "@/components/faq-item";

const features = [
  { icon: BarChart3, title: "Analytics Dashboard", description: "Real-time insights into your product performance with beautiful, actionable dashboards.", color: "bg-blue-100 text-blue-600" },
  { icon: Zap, title: "Smart Automation", description: "Automate repetitive tasks and workflows to save hours every week.", color: "bg-amber-100 text-amber-600" },
  { icon: Shield, title: "Enterprise Security", description: "Bank-grade encryption and SOC 2 compliance to keep your data safe.", color: "bg-green-100 text-green-600" },
  { icon: Puzzle, title: "50+ Integrations", description: "Connect with the tools you already use — Slack, GitHub, Jira, and more.", color: "bg-purple-100 text-purple-600" },
  { icon: RefreshCw, title: "Real-time Sync", description: "Changes sync instantly across all devices and team members.", color: "bg-cyan-100 text-cyan-600" },
  { icon: Sparkles, title: "AI-Powered Insights", description: "Get intelligent suggestions and predictions powered by machine learning.", color: "bg-pink-100 text-pink-600" },
];

const steps = [
  { number: "01", icon: UserPlus, title: "Sign Up", description: "Create your free account in seconds. No credit card required." },
  { number: "02", icon: Settings, title: "Configure", description: "Set up your workspace, invite your team, and connect your tools." },
  { number: "03", icon: Rocket, title: "Launch", description: "Start shipping faster with powerful automation and insights." },
];

const pricing = [
  { name: "Starter", price: "$0", period: "/month", description: "For individuals", features: ["1 Project", "Basic Analytics", "Community Support", "1GB Storage"], cta: "Get Started", highlighted: false },
  { name: "Pro", price: "$29", period: "/month", description: "For growing teams", features: ["Unlimited Projects", "Advanced Analytics", "Priority Support", "100GB Storage", "Custom Domains", "API Access"], cta: "Start Free Trial", highlighted: true },
  { name: "Enterprise", price: "Custom", period: "", description: "For large organizations", features: ["Everything in Pro", "Dedicated Support", "SLA Guarantee", "SSO & SAML", "Unlimited Storage", "Custom Integrations"], cta: "Contact Sales", highlighted: false },
];

const testimonials = [
  { quote: "LaunchPad transformed how we ship products. We went from monthly to weekly releases.", name: "Sarah Chen", role: "CTO at TechFlow", initials: "SC" },
  { quote: "The automation features alone saved us 20 hours per week. Absolutely game-changing.", name: "Marcus Johnson", role: "Lead Dev at DataPrime", initials: "MJ" },
  { quote: "Best developer tool we've adopted this year. The team loves it.", name: "Emily Park", role: "VP Engineering at CloudScale", initials: "EP" },
];

const faqs = [
  { question: "What is LaunchPad?", answer: "LaunchPad is a modern development platform that helps teams ship products faster with powerful automation, real-time collaboration, and AI-powered insights." },
  { question: "How does pricing work?", answer: "Start free with our Starter plan. Upgrade to Pro for $29/month when you need more features. Enterprise plans are custom-priced based on your needs." },
  { question: "Can I cancel anytime?", answer: "Yes, absolutely. There are no long-term contracts. You can cancel your subscription at any time and you won't be charged for the next billing cycle." },
  { question: "Do you offer enterprise plans?", answer: "Yes! Our Enterprise plan includes dedicated support, custom SLAs, SSO/SAML, unlimited storage, and custom integrations. Contact our sales team for pricing." },
  { question: "What integrations do you support?", answer: "We support 50+ integrations including Slack, GitHub, GitLab, Jira, Linear, Notion, Figma, and many more. We also offer a REST API for custom integrations." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <span className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">LaunchPad</span>
              <div className="hidden md:flex items-center gap-6">
                <a href="#features" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Features</a>
                <a href="#pricing" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Pricing</a>
                <a href="#testimonials" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Testimonials</a>
                <a href="#faq" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">FAQ</a>
              </div>
            </div>
            <button className="px-5 py-2 bg-brand-600 text-white text-sm font-semibold rounded-full hover:bg-brand-500 transition shadow-lg shadow-brand-600/20">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-700 mb-6">
              Now in Public Beta
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
              Ship Your Ideas{" "}
              <span className="bg-gradient-to-r from-brand-600 to-pink-500 bg-clip-text text-transparent">10x Faster</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              The modern development platform that helps teams build, ship, and iterate faster with powerful automation and real-time collaboration.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition shadow-xl shadow-gray-900/20 text-lg">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition text-lg">
                ▶ Watch Demo
              </button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2"><span className="font-bold text-gray-900 text-lg">10,000+</span> Users</div>
              <div className="w-px h-5 bg-gray-200" />
              <div className="flex items-center gap-2"><span className="font-bold text-gray-900 text-lg">99.9%</span> Uptime</div>
              <div className="w-px h-5 bg-gray-200" />
              <div className="flex items-center gap-2"><span className="font-bold text-gray-900 text-lg">50+</span> Integrations</div>
            </div>
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      </section>

      {/* Logos */}
      <section className="border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-wider mb-8">Trusted by innovative teams</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {["Acme Corp", "Globex", "Initech", "Umbrella", "Stark Labs", "Wayne Tech"].map((name) => (
              <span key={name} className="text-xl font-bold text-gray-300 hover:text-gray-400 transition">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Everything you need to ship fast</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Powerful features designed to streamline your workflow and accelerate your development process.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="group p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-gray-100/50 hover:-translate-y-1 transition-all duration-300">
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-5`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">How it works</h2>
            <p className="mt-4 text-lg text-gray-600">Get started in three simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-px border-t-2 border-dashed border-gray-300" />
            {steps.map((step) => (
              <div key={step.number} className="text-center relative">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 relative z-10">
                  <step.icon className="w-7 h-7 text-brand-600" />
                </div>
                <span className="text-sm font-bold text-brand-600 mb-2 block">{step.number}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-gray-600">Start free. Upgrade when you need to.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricing.map((plan) => (
            <div key={plan.name} className={`relative rounded-2xl p-8 ${plan.highlighted ? "bg-gray-900 text-white ring-4 ring-brand-600 shadow-2xl scale-105" : "bg-white border border-gray-200"}`}>
              {plan.highlighted && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-600 text-white text-xs font-bold rounded-full">Most Popular</span>
              )}
              <h3 className={`text-lg font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
              <p className={`text-sm ${plan.highlighted ? "text-gray-400" : "text-gray-500"}`}>{plan.description}</p>
              <div className="mt-6 flex items-baseline">
                <span className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.price}</span>
                <span className={`ml-1 ${plan.highlighted ? "text-gray-400" : "text-gray-500"}`}>{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className={`w-4 h-4 shrink-0 ${plan.highlighted ? "text-brand-400" : "text-green-500"}`} />
                    <span className={`text-sm ${plan.highlighted ? "text-gray-300" : "text-gray-600"}`}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`mt-8 w-full py-3 rounded-full font-semibold transition ${
                plan.highlighted ? "bg-brand-600 text-white hover:bg-brand-500" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Loved by developers</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-bold">{t.initials}</div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <div>
          {faqs.map((faq) => (
            <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-800 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white">Ready to Ship Faster?</h2>
          <p className="mt-4 text-brand-200 text-lg">Join thousands of developers building with LaunchPad.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-brand-200 focus:outline-none focus:ring-2 focus:ring-white/40" />
            <button className="px-6 py-3 bg-white text-brand-700 rounded-full font-semibold hover:bg-brand-50 transition whitespace-nowrap">
              Get Early Access
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">Guides</a></li>
                <li><a href="#" className="hover:text-white transition">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
            <p>&copy; 2024 LaunchPad. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
