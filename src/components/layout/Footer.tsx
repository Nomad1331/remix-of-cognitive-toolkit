import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-mono text-sm font-bold">CE</span>
              </div>
              <span className="font-mono font-semibold text-foreground">
                Cognitive Enhancement
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              A science-backed community focused on evidence-based cognitive training. 
              No hype. No woo. Just deliberate practice and measurable progress.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono font-semibold text-sm text-foreground mb-4">Navigate</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/methods" className="text-muted-foreground hover:text-foreground transition-colors">
                  Training Methods
                </Link>
              </li>
              <li>
                <Link to="/foundations" className="text-muted-foreground hover:text-foreground transition-colors">
                  Foundations
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-muted-foreground hover:text-foreground transition-colors">
                  Free Tools
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-muted-foreground hover:text-foreground transition-colors">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Principles */}
          <div>
            <h4 className="font-mono font-semibold text-sm text-foreground mb-4">Principles</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Evidence over anecdote</li>
              <li>Consistency over intensity</li>
              <li>Transfer to real life</li>
              <li>Community accelerates growth</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Cognitive Enhancement Community. 
            <span className="ml-2 font-mono">Utility with dignity.</span>
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            ~429 members doing the work
          </p>
        </div>
      </div>
    </footer>
  );
}
