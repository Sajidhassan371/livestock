"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Activity,
  Droplets,
  Syringe,
  Truck,
  Shield,
  Bot,
  BarChart3,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Cloud,
  Lock,
} from "lucide-react"

const services = [
  {
    icon: Activity,
    title: "Animal Health Monitoring",
    description: "Real-time health tracking with AI-powered disease prediction and early warning alerts.",
    features: ["AI disease prediction", "Health score tracking", "Emergency alerts", "Vet integration"],
  },
  {
    icon: Droplets,
    title: "Milk Production Analytics",
    description: "Comprehensive milk production tracking, quality analysis, and yield optimization.",
    features: ["Daily production tracking", "Quality metrics", "Top performer insights", "Export reports"],
  },
  {
    icon: Syringe,
    title: "Vaccine & Medicine Management",
    description: "Smart scheduling system for vaccinations and medical treatments with automated reminders.",
    features: ["Automated reminders", "Treatment history", "Calendar integration", "SMS/Email alerts"],
  },
  {
    icon: Truck,
    title: "Delivery Management",
    description: "End-to-end delivery tracking with route optimization and customer management.",
    features: ["Real-time tracking", "Route optimization", "Customer orders", "Payment integration"],
  },
  {
    icon: Users,
    title: "Worker Management",
    description: "Complete workforce management including scheduling, attendance, and performance tracking.",
    features: ["Shift scheduling", "Attendance tracking", "Performance metrics", "Payroll management"],
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "24/7 intelligent chatbot for farm management queries, recommendations, and insights.",
    features: ["Natural language", "Farm analytics", "Health advice", "Multi-language"],
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Detailed reports and analytics to help you make data-driven decisions for your farm.",
    features: ["Custom reports", "Revenue analytics", "Performance trends", "Export to PDF/Excel"],
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "Enterprise-grade security with role-based access control and data protection.",
    features: ["JWT authentication", "Role-based access", "Data encryption", "Audit logs"],
  },
]

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small farms getting started",
    features: [
      "Up to 50 animals",
      "Basic health monitoring",
      "Milk production tracking",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "For growing farms with advanced needs",
    features: [
      "Up to 200 animals",
      "AI health predictions",
      "Delivery management",
      "Worker management",
      "Priority support",
      "API access",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large-scale farming operations",
    features: [
      "Unlimited animals",
      "Custom integrations",
      "Dedicated account manager",
      "On-premise deployment",
      "24/7 phone support",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-background to-background py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute -right-1/4 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        </div>
        <div className="container relative mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-emerald-500 hover:underline"
            >
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-foreground md:text-5xl">
              Our{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Comprehensive farm management solutions powered by AI to help you run a
              more efficient and profitable operation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10"
              >
                <div className="mb-4 inline-flex rounded-xl bg-emerald-500/10 p-3 text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { icon: Clock, label: "24/7 Support", desc: "Always available" },
              { icon: Cloud, label: "Cloud-Based", desc: "Access anywhere" },
              { icon: Smartphone, label: "Mobile Ready", desc: "Works on all devices" },
              { icon: Lock, label: "Secure", desc: "Enterprise-grade security" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-500">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold text-foreground">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-muted-foreground">
              Choose the plan that fits your farm&apos;s needs
            </p>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl border p-8 ${
                  plan.popular
                    ? "border-emerald-500 bg-gradient-to-b from-emerald-500/10 to-transparent shadow-xl shadow-emerald-500/10"
                    : "border-border bg-card"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1 text-sm font-medium text-white">
                    Most Popular
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.name === "Enterprise" ? "/contact" : "/auth/register"}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
                    plan.popular
                      ? "bg-emerald-500 text-white hover:bg-emerald-600"
                      : "bg-muted text-foreground hover:bg-accent"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-12 text-center shadow-xl shadow-emerald-500/25"
          >
            <h2 className="text-3xl font-bold text-white">Ready to Get Started?</h2>
            <p className="mt-4 text-emerald-100">
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/auth/register"
                className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-emerald-600 transition-all hover:bg-emerald-50"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border-2 border-white/30 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              >
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
