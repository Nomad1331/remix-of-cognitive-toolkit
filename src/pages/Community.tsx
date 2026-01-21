import { motion } from "framer-motion";
import { Users, MessageSquare, BookOpen, PenTool, ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const features = [
  { icon: MessageSquare, title: "Active Discussions", description: "Daily conversations about training methods, progress, and transfer." },
  { icon: PenTool, title: "Training Diaries", description: "Personal logs where members track progress and share insights." },
  { icon: BookOpen, title: "Resource Sharing", description: "Research papers, book recommendations, and tool development." },
  { icon: Users, title: "Supportive Environment", description: "Serious practitioners helping each other improve." },
];

export default function Community() {
  return (
    <Layout>
      <PageHeader
        title="Join the Community"
        description="429+ members actively training their cognition. Share your progress, learn from others, and accelerate your growth."
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <motion.a
            href="https://discord.gg/cognitiveenhancement"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-primary text-primary-foreground rounded-md p-8 text-center hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.01 }}
          >
            <h2 className="font-mono text-2xl font-bold mb-2">Join Our Discord</h2>
            <p className="text-primary-foreground/80 mb-4">The hub for all community activity</p>
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              Open Discord <ExternalLink className="w-4 h-4" />
            </span>
          </motion.a>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 p-6 bg-card border border-border rounded-md"
              >
                <feature.icon className="w-6 h-6 text-accent shrink-0" />
                <div>
                  <h3 className="font-mono font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
