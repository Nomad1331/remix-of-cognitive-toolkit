import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Target, Lightbulb, Moon, Apple, Dumbbell, ArrowRight, Users, BookOpen, Sparkles, Zap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { MethodCard } from "@/components/ui/MethodCard";

const methods = [
  { title: "Working Memory", description: "Train your cognitive workspace with N-Back and CCT protocols for improved fluid intelligence.", href: "/methods/working-memory", icon: Brain, evidenceLevel: "strong" as const },
  { title: "Reasoning", description: "Develop relational reasoning through RRT and syllogistic training for better problem-solving.", href: "/methods/reasoning", icon: Lightbulb, evidenceLevel: "strong" as const },
  { title: "Attention", description: "Sharpen focus with Aposner, 3D-MOT, and UFOV training for enhanced visual and executive attention.", href: "/methods/attention", icon: Target, evidenceLevel: "moderate" as const },
];

const foundations = [
  { title: "Sleep", href: "/foundations/sleep", icon: Moon },
  { title: "Nutrition", href: "/foundations/nutrition", icon: Apple },
  { title: "Exercise", href: "/foundations/exercise", icon: Dumbbell },
];

const stats = [
  { label: "Active Members", value: "429+", icon: Users },
  { label: "Training Methods", value: "7", icon: Brain },
  { label: "Free Tools", value: "6", icon: Zap },
  { label: "Evidence-Based", value: "100%", icon: Sparkles },
];

export default function Index() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 hero-gradient opacity-[0.03]" />
        <div className="absolute inset-0 neural-pattern" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm font-medium text-accent">Active community of practitioners</span>
            </motion.div>

            <h1 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6">
              Train Your Cognition.<br /><span className="text-muted-foreground">Measure Your Progress.</span>
            </h1>
            <div className="accent-line mb-6" />
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
              A science-backed community of people actively training their cognition through evidence-based methods. No woo. No hype. Just deliberate practice and measurable gains.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/getting-started" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/methods" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary/80 text-secondary-foreground font-medium rounded-lg hover:bg-secondary transition-all border border-border">
                Explore Methods
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }} className="group relative p-5 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card hover:border-border transition-all">
                <stat.icon className="w-5 h-5 text-accent mb-3 group-hover:scale-110 transition-transform" />
                <div className="font-mono text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase mb-3 block">Training Methods</span>
            <h2 className="font-mono text-2xl md:text-3xl font-semibold text-foreground mb-4">What We Actually Do</h2>
            <p className="text-muted-foreground max-w-2xl">Members train daily with specific protocols, track progress in personal diaries, share tools they've built, and discuss how to transfer cognitive gains to real life.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {methods.map((method, index) => (
              <motion.div key={method.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                <MethodCard {...method} />
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-10 flex justify-center">
            <Link to="/getting-started" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors">
              New here? Start with our 30-day guide <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-card/50 to-background" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase mb-3 block">Prerequisites</span>
              <h2 className="font-mono text-2xl md:text-3xl font-semibold text-foreground mb-2">The Foundations</h2>
              <p className="text-muted-foreground max-w-xl">Training without proper foundations is like building on sand. Sleep, nutrition, and exercise are non-negotiables.</p>
            </div>
            <Link to="/foundations" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors shrink-0">View all <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-5">
            {foundations.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                <Link to={item.href} className="group flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-accent/30 hover:shadow-lg transition-all">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                    <item.icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <span className="font-mono font-medium text-foreground">{item.title}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase mb-3 block">Our Philosophy</span>
              <h2 className="font-mono text-2xl md:text-3xl font-semibold text-foreground mb-6">Lab Notebook Meets Quiet Ambition</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>This isn't about IQ flexing or vague "brain hacks." It's a space for people actively doing the work—tracking, testing, iterating.</p>
                <p>Members share personalized training logs, build tools for each other, and discuss what actually works for transferring cognitive gains to real life.</p>
                <p className="font-mono text-foreground text-sm border-l-2 border-accent pl-4 py-1 bg-accent/5 rounded-r-lg">Serious but not stiff. Anti-woo. Pro-clarity.</p>
              </div>
              <div className="mt-8 flex gap-6">
                <Link to="/community" className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"><Users className="w-4 h-4" /> Join the community</Link>
                <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"><BookOpen className="w-4 h-4" /> Read resources</Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl" />
              <h3 className="font-mono font-semibold text-foreground mb-6 relative">Community Principles</h3>
              <ul className="space-y-5 relative">
                {[
                  { title: "Evidence over anecdote", desc: "We prioritize research-backed methods, while using anecdotes to inform direction." },
                  { title: "Consistency beats intensity", desc: "Daily 20-minute sessions outperform sporadic marathon training." },
                  { title: "Transfer is the goal", desc: "Training for its own sake isn't enough—we measure real-world impact." },
                  { title: "Community accelerates growth", desc: "Sharing logs, tools, and insights helps everyone progress faster." },
                ].map((principle, index) => (
                  <li key={principle.title} className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <span className="font-mono text-sm font-bold text-accent">{index + 1}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">{principle.title}</span>
                      <p className="text-sm text-muted-foreground mt-0.5">{principle.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-50" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
            <h2 className="font-mono text-2xl md:text-3xl font-semibold text-foreground mb-4">Ready to Start Training?</h2>
            <p className="text-muted-foreground mb-10 max-w-lg mx-auto">Explore our free tools, understand the methods, and join a community of people who are actually doing the work.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/tools" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                Browse Free Tools <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/faq" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary/80 text-secondary-foreground font-medium rounded-lg hover:bg-secondary transition-all border border-border">Read FAQ</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
