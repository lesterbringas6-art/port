import { motion } from "framer-motion";
import { Target, MessageCircle, Users, HelpCircle } from "lucide-react";
import { currentFocus } from "@/data/portfolio";

const askMeAbout = [
  "Arduino projects and sensor integration",
  "Embedded systems basics",
  "MySQL optimization",
  "MVC (CodeIgniter)",
  "API + Arduino integration",
];

const collaboration = [
  "Open-source contributions",
  "Arduino-based IoT projects",
  "Beginner-to-intermediate IoT + Web integration",
  "Backend-heavy systems",
];

const CurrentFocus = () => (
  <section className="section-container">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title gradient-text flex items-center gap-3">
        <Target size={32} /> Current Focus
      </h2>
      <p className="section-subtitle">What I'm working on right now</p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {currentFocus.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="glass p-5"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-heading font-medium text-foreground">{item.label}</span>
              <span className="text-primary font-mono text-sm">{item.progress}%</span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-2">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-neon-purple"
                initial={{ width: 0 }}
                whileInView={{ width: `${item.progress}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{item.detail}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h3 className="font-heading font-semibold text-foreground flex items-center gap-2 mb-4">
            <Users size={20} className="text-primary" /> Open to Collaborate
          </h3>
          <ul className="space-y-2">
            {collaboration.map((item, i) => (
              <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass p-6">
          <h3 className="font-heading font-semibold text-foreground flex items-center gap-2 mb-4">
            <HelpCircle size={20} className="text-primary" /> Ask Me About
          </h3>
          <ul className="space-y-2">
            {askMeAbout.map((item, i) => (
              <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                <MessageCircle size={14} className="text-primary mt-0.5 shrink-0" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  </section>
);

export default CurrentFocus;
