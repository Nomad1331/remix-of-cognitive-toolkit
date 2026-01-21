import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Target, TrendingUp, Brain, Lightbulb, CheckCircle, ArrowRight, Plus, Moon, Dumbbell, Trash2, Save } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Session {
  id: string;
  time: string;
  type: string;
  duration: string;
  metric: string;
  notes: string;
}

interface DayEntry {
  date: string;
  sleepHours: string;
  exercise: string;
  mood: string;
  sessions: Session[];
  transfer: string;
}

const defaultDay: DayEntry = {
  date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
  sleepHours: "",
  exercise: "",
  mood: "",
  sessions: [],
  transfer: ""
};

export default function TrainingLog() {
  const [entries, setEntries] = useState<DayEntry[]>([defaultDay]);
  const [activeDay, setActiveDay] = useState(0);

  const currentEntry = entries[activeDay];

  const addSession = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: "N-Back",
      duration: "20 min",
      metric: "",
      notes: ""
    };
    const updated = [...entries];
    updated[activeDay].sessions.push(newSession);
    setEntries(updated);
  };

  const updateSession = (sessionId: string, field: keyof Session, value: string) => {
    const updated = [...entries];
    const session = updated[activeDay].sessions.find(s => s.id === sessionId);
    if (session) {
      (session as any)[field] = value;
      setEntries(updated);
    }
  };

  const removeSession = (sessionId: string) => {
    const updated = [...entries];
    updated[activeDay].sessions = updated[activeDay].sessions.filter(s => s.id !== sessionId);
    setEntries(updated);
  };

  const updateFoundation = (field: keyof DayEntry, value: string) => {
    const updated = [...entries];
    (updated[activeDay] as any)[field] = value;
    setEntries(updated);
  };

  // Calculate stats
  const totalMinutes = currentEntry.sessions.reduce((acc, s) => {
    const match = s.duration.match(/(\d+)/);
    return acc + (match ? parseInt(match[1]) : 0);
  }, 0);
  const sessionCount = currentEntry.sessions.length;
  const sleepNum = parseFloat(currentEntry.sleepHours) || 0;

  return (
    <Layout>
      <PageHeader
        title="Training Log"
        description="Track your cognitive training progress. Log sessions, monitor the 5 pillars, and observe transfer effects."
        badge="Interactive"
      />

      {/* Stats Overview */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Today's Training</div>
              <div className="font-mono text-2xl font-bold text-foreground">{totalMinutes} min</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Sessions</div>
              <div className="font-mono text-2xl font-bold text-foreground">{sessionCount}</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Sleep</div>
              <div className="font-mono text-2xl font-bold text-foreground">{sleepNum > 0 ? `${sleepNum}h` : "—"}</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Status</div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${sessionCount > 0 ? 'bg-success' : 'bg-muted-foreground/30'}`} 
                     style={sessionCount > 0 ? { boxShadow: '0 0 8px hsl(var(--success) / 0.6)' } : {}} />
                <span className="font-mono text-foreground">{sessionCount > 0 ? 'Active' : 'No sessions'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Log */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {/* Day Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b border-border bg-secondary/30 gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-accent" />
                <h3 className="font-mono font-semibold text-foreground">{currentEntry.date}</h3>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Sleep (e.g., 8h)"
                    value={currentEntry.sleepHours}
                    onChange={(e) => updateFoundation('sleepHours', e.target.value)}
                    className="w-28 h-8 text-sm"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Exercise"
                    value={currentEntry.exercise}
                    onChange={(e) => updateFoundation('exercise', e.target.value)}
                    className="w-28 h-8 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Sessions */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-mono font-semibold text-foreground flex items-center gap-2">
                  <Brain className="w-4 h-4 text-accent" />
                  Training Sessions
                </h4>
                <Button onClick={addSession} size="sm" variant="outline" className="gap-2">
                  <Plus className="w-4 h-4" /> Add Session
                </Button>
              </div>

              {currentEntry.sessions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Brain className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No sessions logged yet. Click "Add Session" to start tracking.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentEntry.sessions.map((session) => (
                    <motion.div 
                      key={session.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="log-entry"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-3">
                        <Input 
                          placeholder="Time"
                          value={session.time}
                          onChange={(e) => updateSession(session.id, 'time', e.target.value)}
                          className="h-9"
                        />
                        <select 
                          value={session.type}
                          onChange={(e) => updateSession(session.id, 'type', e.target.value)}
                          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                        >
                          <option>N-Back</option>
                          <option>CCT</option>
                          <option>RRT (Syllogimous)</option>
                          <option>RRT (Cogncels)</option>
                          <option>Aposner</option>
                          <option>3D-MOT</option>
                          <option>UFOV</option>
                        </select>
                        <Input 
                          placeholder="Duration"
                          value={session.duration}
                          onChange={(e) => updateSession(session.id, 'duration', e.target.value)}
                          className="h-9"
                        />
                        <Input 
                          placeholder="Metric (e.g., 78%)"
                          value={session.metric}
                          onChange={(e) => updateSession(session.id, 'metric', e.target.value)}
                          className="h-9"
                        />
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => removeSession(session.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <Input 
                        placeholder="Session notes..."
                        value={session.notes}
                        onChange={(e) => updateSession(session.id, 'notes', e.target.value)}
                        className="h-9"
                      />
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Transfer Notes */}
              <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-foreground">Transfer Observations</span>
                </div>
                <Input 
                  placeholder="Did you notice any real-world cognitive improvements today?"
                  value={currentEntry.transfer}
                  onChange={(e) => updateFoundation('transfer', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-accent" />
              Pro Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div><strong className="text-foreground">Log immediately:</strong> <span className="text-muted-foreground">Fill in your log right after training while the session is fresh.</span></div>
              <div><strong className="text-foreground">Track foundations:</strong> <span className="text-muted-foreground">Sleep and exercise dramatically affect training performance.</span></div>
              <div><strong className="text-foreground">Note transfer:</strong> <span className="text-muted-foreground">Training isn't the goal—real-world improvement is.</span></div>
              <div><strong className="text-foreground">Be consistent:</strong> <span className="text-muted-foreground">Daily tracking creates accountability and reveals patterns.</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4">Ready to Start Training?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Begin with our 30-day guide and use the tools that work.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/getting-started" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              Start 30-Day Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/tools" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border">
              <Brain className="w-4 h-4" /> Open Tools
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
