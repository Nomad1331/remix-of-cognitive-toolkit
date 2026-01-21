import { motion } from "framer-motion";
import { Calendar, Clock, Target, TrendingUp, Brain, Lightbulb, CheckCircle, ArrowRight, Plus, Moon, Dumbbell, Download } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Link } from "react-router-dom";

// Sample training log data - this represents what a real log might look like
const sampleWeek = [
  {
    date: "Monday, Jan 20",
    completed: true,
    sessions: [
      { time: "7:30 AM", type: "N-Back", duration: "20 min", level: "4-back", accuracy: "78%", notes: "Morning session after walk. Felt sharp." },
      { time: "6:00 PM", type: "RRT (Syllogimous)", duration: "15 min", difficulty: "Medium", correct: "12/15", notes: "Struggled with 4-term syllogisms." },
    ],
    foundations: { sleep: "7.5h", exercise: "20 min walk", mood: "Good" },
    transfer: "Applied improved focus during 2-hour deep work session on coding project."
  },
  {
    date: "Tuesday, Jan 21",
    completed: true,
    sessions: [
      { time: "7:45 AM", type: "N-Back", duration: "20 min", level: "4-back", accuracy: "82%", notes: "Better than yesterday. The consistency is helping." },
      { time: "5:30 PM", type: "3D-MOT", duration: "15 min", speed: "Level 5", tracked: "4/5 objects", notes: "New personal best on tracking speed." },
    ],
    foundations: { sleep: "8h", exercise: "30 min jog", mood: "Great" },
    transfer: "Noticed better ability to track multiple conversation threads in team meeting."
  },
  {
    date: "Wednesday, Jan 22",
    completed: true,
    sessions: [
      { time: "7:30 AM", type: "CCT", duration: "25 min", mode: "Adaptive", score: "1250", notes: "Challenging session. Task-switching felt smoother." },
    ],
    foundations: { sleep: "6.5h", exercise: "Rest day", mood: "Tired" },
    transfer: "Less sleep showed. Will prioritize rest tonight."
  },
  {
    date: "Thursday, Jan 23",
    completed: false,
    sessions: [],
    foundations: { sleep: "9h", exercise: "15 min walk", mood: "Recovered" },
    transfer: "Rest day for cognitive training. Focus on recovery."
  },
  {
    date: "Friday, Jan 24",
    completed: true,
    sessions: [
      { time: "7:30 AM", type: "N-Back", duration: "20 min", level: "4-back → 5-back", accuracy: "71%", notes: "First attempt at 5-back. Challenging but felt good." },
      { time: "6:00 PM", type: "Aposner", duration: "15 min", mode: "All networks", score: "320ms avg", notes: "Orienting network improving steadily." },
    ],
    foundations: { sleep: "8h", exercise: "45 min gym", mood: "Energized" },
    transfer: "Gym session before dinner helped evening focus. Reading comprehension felt sharper."
  },
];

const weeklyStats = [
  { label: "Total Training Time", value: "2h 30min", trend: "+15min", positive: true },
  { label: "Avg N-Back Accuracy", value: "77%", trend: "+3%", positive: true },
  { label: "Sessions Completed", value: "8/10", trend: "On track", positive: true },
  { label: "Avg Sleep", value: "7.8h", trend: "+0.3h", positive: true },
];

const templateStructure = [
  {
    section: "Daily Entry",
    fields: [
      "Date and day of week",
      "Training sessions (time, type, duration, metrics)",
      "Foundations check (sleep hours, exercise, mood)",
      "Transfer observations (real-world applications)",
      "Notes and reflections"
    ]
  },
  {
    section: "Weekly Review",
    fields: [
      "Total training time vs. goal",
      "Average accuracy/scores per method",
      "Foundation consistency score",
      "Notable transfer experiences",
      "Adjustments for next week"
    ]
  },
  {
    section: "Monthly Assessment",
    fields: [
      "Progress on primary training method",
      "N-back level progression",
      "Real-world cognitive improvements",
      "Foundation optimization",
      "Next month's focus areas"
    ]
  }
];

export default function TrainingLog() {
  return (
    <Layout>
      <PageHeader
        title="Training Log Template"
        description="A structured template for tracking your cognitive training progress. Based on practices from our most consistent community members."
        badge="Example Template"
      />

      {/* Introduction */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-accent/10 border border-accent/25 rounded-2xl p-6 md:p-8"
          >
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
              <Calendar className="w-6 h-6 text-accent" />
              Why Track Your Training?
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Consistency</h3>
                <p className="text-sm">Logging creates accountability. Members who track consistently train more regularly.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Pattern Recognition</h3>
                <p className="text-sm">Spot what affects your performance—sleep, time of day, exercise, nutrition.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Transfer Awareness</h3>
                <p className="text-sm">Document real-world applications to connect training with actual cognitive gains.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Weekly Stats Overview */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
              <span className="w-8 h-px bg-accent" />
              Weekly Overview
            </span>
            <h2 className="font-mono text-2xl font-bold text-foreground mb-6">
              Week of Jan 20-24, 2026
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {weeklyStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className="font-mono text-2xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className={`inline-flex items-center gap-1 text-xs font-medium ${stat.positive ? 'text-success' : 'text-warning'}`}>
                  <TrendingUp className="w-3 h-3" />
                  {stat.trend}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Entries */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
              <span className="w-8 h-px bg-accent" />
              Sample Daily Entries
            </span>
            <h2 className="font-mono text-2xl font-bold text-foreground mb-3">
              What a Training Week Looks Like
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              This example shows how community members structure their daily training logs. 
              Adapt the format to what works for you.
            </p>
          </motion.div>

          <div className="space-y-6">
            {sampleWeek.map((day, dayIndex) => (
              <motion.div
                key={day.date}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: dayIndex * 0.1 }}
                className="bg-card border border-border rounded-2xl overflow-hidden"
              >
                {/* Day Header */}
                <div className="flex items-center justify-between p-5 border-b border-border bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${day.completed ? 'bg-success' : 'bg-muted-foreground/30'}`} 
                         style={day.completed ? { boxShadow: '0 0 8px hsl(var(--success) / 0.6)' } : {}} />
                    <h3 className="font-mono font-semibold text-foreground">{day.date}</h3>
                    {!day.completed && (
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Rest Day</span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Moon className="w-4 h-4" />
                      {day.foundations.sleep}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Dumbbell className="w-4 h-4" />
                      {day.foundations.exercise}
                    </span>
                  </div>
                </div>

                {/* Sessions */}
                {day.sessions.length > 0 && (
                  <div className="p-5">
                    <div className="space-y-4">
                      {day.sessions.map((session, sessionIndex) => (
                        <div key={sessionIndex} className="log-entry">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono text-muted-foreground">{session.time}</span>
                              <span className="font-semibold text-foreground">{session.type}</span>
                              <span className="metric-pill">{session.duration}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {session.level && <span className="text-xs bg-blue-500/10 text-blue-500 dark:text-blue-400 px-2 py-1 rounded-lg">Level: {session.level}</span>}
                            {session.accuracy && <span className="text-xs bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 px-2 py-1 rounded-lg">Accuracy: {session.accuracy}</span>}
                            {session.difficulty && <span className="text-xs bg-purple-500/10 text-purple-500 dark:text-purple-400 px-2 py-1 rounded-lg">{session.difficulty}</span>}
                            {session.correct && <span className="text-xs bg-amber-500/10 text-amber-500 dark:text-amber-400 px-2 py-1 rounded-lg">{session.correct} correct</span>}
                            {session.speed && <span className="text-xs bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 px-2 py-1 rounded-lg">{session.speed}</span>}
                            {session.tracked && <span className="text-xs bg-pink-500/10 text-pink-500 dark:text-pink-400 px-2 py-1 rounded-lg">{session.tracked}</span>}
                            {session.mode && <span className="text-xs bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 px-2 py-1 rounded-lg">{session.mode}</span>}
                            {session.score && <span className="text-xs bg-orange-500/10 text-orange-500 dark:text-orange-400 px-2 py-1 rounded-lg">Score: {session.score}</span>}
                          </div>
                          <p className="text-sm text-muted-foreground italic">"{session.notes}"</p>
                        </div>
                      ))}
                    </div>

                    {/* Transfer Section */}
                    {day.transfer && (
                      <div className="mt-5 p-4 bg-accent/5 border border-accent/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-4 h-4 text-accent" />
                          <span className="text-sm font-semibold text-foreground">Transfer Note</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{day.transfer}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Rest day content */}
                {!day.completed && (
                  <div className="p-5">
                    <p className="text-sm text-muted-foreground">{day.transfer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Structure */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
              <span className="w-8 h-px bg-accent" />
              Build Your Own
            </span>
            <h2 className="font-mono text-2xl font-bold text-foreground mb-3">
              Template Structure
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Use this structure as a starting point. You can track in a spreadsheet, notes app, 
              or even pen and paper—what matters is consistency.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {templateStructure.map((item, index) => (
              <motion.div
                key={item.section}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <span className="font-mono text-accent font-bold">{index + 1}</span>
                </div>
                <h3 className="font-mono font-semibold text-foreground mb-4">{item.section}</h3>
                <ul className="space-y-2">
                  {item.fields.map((field, fieldIndex) => (
                    <li key={fieldIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      {field}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <h2 className="font-mono text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-accent" />
              Pro Tips from the Community
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Keep It Simple</h3>
                <p className="text-sm text-muted-foreground">Don't overcomplicate your log. Start with the basics (date, session, duration, one metric) and add complexity only when needed.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Log Immediately</h3>
                <p className="text-sm text-muted-foreground">Fill in your log right after training while the session is fresh. Delayed logging leads to forgotten details.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Track Foundations Too</h3>
                <p className="text-sm text-muted-foreground">Sleep, exercise, and mood dramatically affect training performance. Tracking these helps identify patterns.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Note Transfer Experiences</h3>
                <p className="text-sm text-muted-foreground">Training isn't the goal—real-world improvement is. Document when you notice cognitive gains in daily life.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-card" />
        <div className="absolute inset-0 neural-pattern opacity-30" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-mono text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Start Tracking?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Begin with our 30-day guide and start logging from day one. 
              Join the Discord to share your diary with the community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/getting-started"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/25"
              >
                Start 30-Day Guide
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border"
              >
                <Brain className="w-4 h-4" />
                Open Training Tools
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
