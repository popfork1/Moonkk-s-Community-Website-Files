import { motion } from "framer-motion";
import { ArrowRight, Code2, Gamepad, Zap, Users } from "lucide-react";
import { Link } from "wouter";
import { PageHeader } from "@/components/PageHeader";

const features = [
  {
    icon: Code2,
    title: "Elite Scripts",
    desc: "Optimized, high-performance scripts for your favorite games.",
    href: "/scripts",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20"
  },
  {
    icon: Gamepad,
    title: "Free Games",
    desc: "Curated list of premium games currently free to claim.",
    href: "/games",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    icon: Zap,
    title: "Updates",
    desc: "Stay ahead with the latest changelogs and community news.",
    href: "/updates",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20"
  },
  {
    icon: Users,
    title: "Community",
    desc: "Join thousands of members sharing content and ideas.",
    href: "/socials",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-30" />
          <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-secondary/10 rounded-full blur-[100px] opacity-20" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mx-auto max-w-4xl font-display text-5xl font-bold tracking-tight text-white sm:text-7xl mb-6">
              Welcome to the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary text-glow">
                Moonkk Community
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              The ultimate hub for gaming scripts, free content, and community showcase. 
              Elevate your experience with our premium tools.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/scripts">
                <button className="group relative px-8 py-3 rounded-xl bg-primary font-semibold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-200">
                  <span className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 animate-shimmer" />
                  Browse Scripts
                </button>
              </Link>
              <Link href="/socials">
                <div className="flex items-center gap-2 text-sm font-semibold leading-6 text-white hover:text-primary transition-colors cursor-pointer group">
                  Join Discord <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-black/20 backdrop-blur-sm border-y border-white/5">
        <div className="container mx-auto px-4">
          <PageHeader title="Why Choose Us" description="Everything you need in one place" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {features.map((feature, idx) => (
              <Link key={idx} href={feature.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`relative p-6 rounded-2xl border ${feature.border} ${feature.bg} bg-opacity-50 hover:bg-opacity-100 transition-all cursor-pointer h-full group`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.bg} border ${feature.border}`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-glow transition-all">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 text-center">
            {[
              { label: 'Scripts Available', value: '100+' },
              { label: 'Community Members', value: '5k+' },
              { label: 'Free Games Tracked', value: '50+' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-card/50 rounded-2xl p-8 border border-white/5"
              >
                <div className="text-4xl font-bold font-display text-primary mb-2">{stat.value}</div>
                <div className="text-gray-400 font-mono text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
