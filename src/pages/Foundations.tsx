import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Moon, Apple, Dumbbell, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const foundations = [
  {
    title: "Sleep",
    description: "Sleep is when memory consolidation happens. Without adequate sleep, training gains don't stick. Aim for 7-9 hours and consistent sleep/wake times.",
    href: "/foundations/sleep",
    icon: Moon,
    keyPoints: [
      "Memory consolidation occurs during sleep",
      "Sleep deprivation impairs working memory and attention",
      "Consistency matters as much as duration",
    ],
  },
  {
    title: "Nutrition",
    description: "The brain consumes 20% of your metabolic resources. Proper nutrition—especially omega-3s, antioxidants, and stable blood sugar—supports optimal cognitive function.",
    href: "/foundations/nutrition",
    icon: Apple,
    keyPoints: [
      "Omega-3 fatty acids support neuronal health",
      "Blood sugar stability affects focus and energy",
      "Hydration impacts cognitive performance",
    ],
  },
  {
    title: "Exercise",
    description: "Physical exercise is one of the most evidence-backed interventions for cognitive function. It promotes BDNF, neurogenesis, and improved blood flow to the brain.",
    href: "/foundations/exercise",
    icon: Dumbbell,
    keyPoints: [
      "BDNF promotes neuroplasticity",
      "Aerobic exercise has the strongest cognitive benefits",
      "Even walking improves focus and mood",
    ],
  },
];

export default function Foundations() {
  return (
    <Layout>
      <PageHeader
        title="Foundations"
        description="Cognitive training without proper foundations is like trying to build muscle while malnourished and sleep-deprived. These aren't optional—they're prerequisites."
      />

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="space-y-12">
            {foundations.map((foundation, index) => (
              <motion.div
                key={foundation.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-md p-8"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-2/3">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center">
                        <foundation.icon className="w-5 h-5 text-foreground" />
                      </div>
                      <h2 className="font-mono text-xl font-semibold text-foreground">
                        {foundation.title}
                      </h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {foundation.description}
                    </p>
                    <Link
                      to={foundation.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
                    >
                      Learn more about {foundation.title.toLowerCase()}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="md:w-1/3 bg-secondary/30 rounded-md p-6">
                    <h3 className="font-mono text-sm font-semibold text-foreground mb-3">
                      Key Points
                    </h3>
                    <ul className="space-y-2">
                      {foundation.keyPoints.map((point, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-card border border-border rounded-md p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
              The Hierarchy of Cognitive Enhancement
            </h2>
            <div className="prose prose-sm text-muted-foreground max-w-none">
              <p>
                Before spending hours on n-back or RRT, ensure your foundations are solid. 
                The hierarchy, roughly:
              </p>
              <ol className="mt-4 space-y-2">
                <li><strong className="text-foreground">1. Sleep</strong> — Non-negotiable. Fix this first.</li>
                <li><strong className="text-foreground">2. Exercise</strong> — 30 minutes of cardio has immediate cognitive effects.</li>
                <li><strong className="text-foreground">3. Nutrition</strong> — Stable blood sugar, adequate protein, essential fats.</li>
                <li><strong className="text-foreground">4. Stress management</strong> — Chronic stress impairs memory and focus.</li>
                <li><strong className="text-foreground">5. Cognitive training</strong> — Now your training will actually stick.</li>
              </ol>
              <p className="mt-4">
                Many people try to optimize step 5 while neglecting steps 1-4. Don't make this mistake.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
