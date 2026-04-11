import { motion } from "framer-motion";
import { Github, GitBranch, Star, GitCommit } from "lucide-react";

const stats = [
  { icon: GitBranch, label: "Repositories", value: "25+" },
  { icon: Star, label: "Stars Earned", value: "40+" },
  { icon: GitCommit, label: "Contributions", value: "500+" },
];

const GitHubStats = () => (
  <section className="section-container">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title gradient-text flex items-center gap-3">
        <Github size={32} /> GitHub Stats
      </h2>
      <p className="section-subtitle">My open-source contributions</p>

      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="glass p-6 text-center hover:neon-border transition-shadow"
          >
            <stat.icon className="mx-auto text-primary mb-3" size={28} />
            <p className="text-3xl font-heading font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass p-6 text-center">
        <p className="text-muted-foreground text-sm mb-3">
          Connect your GitHub username to display live stats, contribution graph, and top languages.
        </p>
        <a
          href="https://github.com/lesterbringas6-art"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-mono"
        >
          <Github size={16} /> View GitHub Profile
        </a>
      </div>
    </motion.div>
  </section>
);

export default GitHubStats;
