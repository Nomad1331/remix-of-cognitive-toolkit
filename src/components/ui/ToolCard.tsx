import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface ToolCardProps {
  name: string;
  description: string;
  url: string;
  category: string;
  tags?: string[];
}

export function ToolCard({ name, description, url, category, tags = [] }: ToolCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="tool-card group block"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="tag mb-2">{category}</span>
          <h3 className="font-mono font-semibold text-foreground mt-2 group-hover:text-accent transition-colors">
            {name}
          </h3>
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        {description}
      </p>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.map((tag) => (
            <span key={tag} className="text-xs text-subtle font-mono">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </motion.a>
  );
}
