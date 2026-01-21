import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ToolCard } from "@/components/ui/ToolCard";

const tools = [
  {
    name: "Quad-Box N-Back",
    description: "Multi-stimulus n-back training with position, color, audio, and shape modalities. The gold standard for working memory training.",
    url: "https://quad-box.netlify.app/",
    category: "Working Memory",
    tags: ["n-back", "fluid-intelligence", "wm"],
  },
  {
    name: "CCT (Cognitive Control Training)",
    description: "Comprehensive cognitive control training targeting executive functions and working memory capacity.",
    url: "https://serene-crisp-7d9db0.netlify.app/",
    category: "Working Memory",
    tags: ["executive-function", "cognitive-control"],
  },
  {
    name: "Syllogimous v3",
    description: "Advanced syllogistic reasoning trainer. Practice deductive logic with increasingly complex arguments and relational structures.",
    url: "https://soamsy.github.io/Syllogimous-v3/",
    category: "Reasoning",
    tags: ["rrt", "logic", "syllogisms"],
  },
  {
    name: "Cogncels RRT",
    description: "Relational reasoning training focused on abstract relations. Great for building the relational reasoning foundation.",
    url: "https://cogncels.netlify.app/",
    category: "Reasoning",
    tags: ["rrt", "relational-frame"],
  },
  {
    name: "Aposner",
    description: "Attention Network Test training based on the Posner cueing paradigm. Trains alerting, orienting, and executive attention.",
    url: "https://aposner.netlify.app/",
    category: "Attention",
    tags: ["ant", "focus", "executive-attention"],
  },
  {
    name: "3D-MOT",
    description: "Multiple Object Tracking in 3D space. Trains visual attention, processing speed, and the ability to track multiple moving targets.",
    url: "https://just-3d-mot.netlify.app/",
    category: "Attention",
    tags: ["mot", "visual-tracking", "processing-speed"],
  },
  {
    name: "UFOV",
    description: "Useful Field of View training. Expands peripheral attention and improves visual processing speed. Well-researched for aging.",
    url: "https://sourceforge.net/projects/ufov/",
    category: "Attention",
    tags: ["peripheral-attention", "processing-speed"],
  },
];

const categories = ["All", "Working Memory", "Reasoning", "Attention"];

export default function Tools() {
  return (
    <Layout>
      <PageHeader
        title="Free Training Tools"
        description="All the tools used by our community are free and open source. Built by members, maintained by the community, focused on what actually works."
      />

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="bg-card border border-border rounded-md p-6 mb-12">
            <h2 className="font-mono font-semibold text-foreground mb-3">
              About These Tools
            </h2>
            <div className="prose prose-sm text-muted-foreground">
              <p>
                These tools are developed and maintained by community members. They're free to use, 
                with no accounts required. We previously used Neurevo but have since moved to these 
                alternatives which better serve our training needs.
              </p>
              <p className="mt-2">
                Each tool is designed for a specific cognitive domain. Most members use 2-3 tools 
                in rotation, training 20-30 minutes daily.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ToolCard {...tool} />
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-card border border-border rounded-md p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
              Suggested Training Stack
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-mono font-semibold text-foreground mb-2 text-sm">Beginner</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• N-Back (start with 2-back)</li>
                  <li>• One RRT tool (Cogncels or Syllogimous)</li>
                  <li>• 20 min/day total</li>
                </ul>
              </div>
              <div>
                <h3 className="font-mono font-semibold text-foreground mb-2 text-sm">Intermediate</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• N-Back (progress to 3-4 back)</li>
                  <li>• Both RRT tools in rotation</li>
                  <li>• Add Aposner or 3D-MOT</li>
                  <li>• 30-40 min/day total</li>
                </ul>
              </div>
              <div>
                <h3 className="font-mono font-semibold text-foreground mb-2 text-sm">Advanced</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Quad N-Back (all modalities)</li>
                  <li>• Complex RRT problems</li>
                  <li>• Full attention training rotation</li>
                  <li>• 45-60 min/day total</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
