"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Users,
  Target,
  Award,
  Globe,
  Heart,
  Leaf,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

const stats = [
  { value: "10,000+", label: "Farms Using FarmTech" },
  { value: "2M+", label: "Animals Managed" },
  { value: "50+", label: "Countries" },
  { value: "99.9%", label: "Uptime" },
]

const values = [
  {
    icon: Heart,
    title: "Animal Welfare",
    description: "We believe in putting animal health and well-being at the forefront of everything we do.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Our solutions help farmers reduce waste and optimize resources for a greener future.",
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "Continuously pushing the boundaries of what&apos;s possible in farm management technology.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a global community of farmers sharing knowledge and best practices.",
  },
]

const team = [
  { name: "Dr. Sarah Chen", role: "CEO & Founder", image: "SC" },
  { name: "Michael Torres", role: "CTO", image: "MT" },
  { name: "Emma Williams", role: "Head of AI", image: "EW" },
  { name: "James Anderson", role: "VP of Sales", image: "JA" },
]

const milestones = [
  { year: "2019", event: "FarmTech founded with a vision to revolutionize farming" },
  { year: "2020", event: "Launched first AI-powered health prediction system" },
  { year: "2021", event: "Reached 1,000 farms and expanded to 10 countries" },
  { year: "2022", event: "Introduced real-time IoT integration" },
  { year: "2023", event: "AI assistant launched with 95% accuracy" },
  { year: "2024", event: "Serving 10,000+ farms in 50+ countries" },
]

export default function AboutPage() {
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
              About{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
                FarmTech
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We&apos;re on a mission to transform livestock farming through intelligent
              technology, making farm management smarter, more efficient, and more humane.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-emerald-500">{stat.value}</p>
                <p className="mt-2 text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-500">
                Our Mission
              </span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                Empowering farmers with intelligent technology
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                At FarmTech, we believe that every farmer deserves access to cutting-edge
                technology that can help them care for their animals better, increase
                productivity, and build more sustainable operations.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "AI-powered health monitoring and predictions",
                  "Real-time analytics and actionable insights",
                  "Seamless integration with existing workflows",
                  "24/7 support and continuous innovation",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <Target className="mx-auto h-16 w-16 text-emerald-500" />
                    <p className="mt-4 text-xl font-semibold text-foreground">
                      Smart Farming for Everyone
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold text-foreground">Our Values</h2>
            <p className="mt-4 text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
              >
                <div className="mb-4 inline-flex rounded-xl bg-emerald-500/10 p-3 text-emerald-500">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold text-foreground">Our Journey</h2>
            <p className="mt-4 text-muted-foreground">
              Key milestones in our mission to transform farming
            </p>
          </motion.div>
          <div className="mx-auto max-w-3xl">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-6 pb-8 last:pb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="h-full w-px bg-border" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <span className="text-sm font-medium text-emerald-500">{milestone.year}</span>
                  <p className="mt-1 text-foreground">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold text-foreground">Leadership Team</h2>
            <p className="mt-4 text-muted-foreground">
              Meet the people driving innovation at FarmTech
            </p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-border bg-card p-6 text-center transition-all hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-2xl font-bold text-white">
                  {member.image}
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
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
            <h2 className="text-3xl font-bold text-white">Ready to Transform Your Farm?</h2>
            <p className="mt-4 text-emerald-100">
              Join thousands of farmers already using FarmTech to improve their operations.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/auth/register"
                className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-emerald-600 transition-all hover:bg-emerald-50"
              >
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border-2 border-white/30 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
