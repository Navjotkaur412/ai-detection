import { motion } from "framer-motion";
import { Shield, Brain, Database, Zap, CheckCircle } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Detection",
    desc: "Advanced algorithms analyze prescriptions against comprehensive safety databases in real-time.",
  },
  {
    icon: Database,
    title: "Comprehensive Database",
    desc: "Extensive medicine database with dosage limits, allergy conflicts, and drug interaction data.",
  },
  {
    icon: Zap,
    title: "Instant Analysis",
    desc: "Get safety results in seconds with detailed risk breakdowns and confidence scores.",
  },
  {
    icon: Shield,
    title: "Multi-Layer Safety",
    desc: "Checks overdose risk, allergy conflicts, drug interactions, and age-specific warnings.",
  },
];

const About = () => (
  <div className="space-y-8 max-w-3xl">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl font-display font-bold text-foreground">About the System</h1>
      <p className="text-muted-foreground mt-2 leading-relaxed">
        The AI Prescription Error Detection System is an intelligent safety tool designed to
        help healthcare professionals identify potential prescription risks before they reach patients.
      </p>
    </motion.div>

    <div className="grid sm:grid-cols-2 gap-4">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-5"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
            <f.icon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
          <p className="text-sm text-muted-foreground">{f.desc}</p>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card p-6"
    >
      <h3 className="font-display font-semibold text-foreground mb-4">Detection Capabilities</h3>
      <ul className="space-y-3">
        {[
          "Overdose detection based on maximum safe dosage limits",
          "Allergy conflict identification from patient allergy profiles",
          "Drug-drug interaction analysis across prescribed medications",
          "Age-specific risk assessment for pediatric and elderly patients",
          "AI confidence scoring for each analysis",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
            <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>

    <p className="text-xs text-muted-foreground">
      ⚠️ This is a prototype for innovation competition demo purposes. Not intended for clinical use.
    </p>
  </div>
);

export default About;
