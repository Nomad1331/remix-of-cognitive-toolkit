import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface MethodCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  evidenceLevel?: "strong" | "moderate" | "emerging";
}

export function MethodCard({ title, description, href, icon: Icon, evidenceLevel = "moderate" }: MethodCardProps) {
  const evidenceLabels = {
    strong: "Strong evidence",
    moderate: "Moderate evidence",
    emerging: "Emerging evidence",
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={href}
        className="block bg-card border border-border rounded-md p-6 card-hover group h-full"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">
                {title}
              </h3>
            </div>
            <span className="evidence-tag text-[10px] mb-2 inline-block">
              {evidenceLabels[evidenceLevel]}
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              {description}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0" />
        </div>
      </Link>
    </motion.div>
  );
}
