import { motion } from "framer-motion";
import { RiskLevel } from "@/data/medicines";

interface RiskGaugeProps {
  score: number;
  riskLevel: RiskLevel;
  confidence: number;
}

const riskColors: Record<RiskLevel, { stroke: string; bg: string; label: string }> = {
  safe: { stroke: "hsl(152 69% 40%)", bg: "hsl(152 69% 40% / 0.1)", label: "Safe" },
  warning: { stroke: "hsl(38 92% 50%)", bg: "hsl(38 92% 50% / 0.1)", label: "Warning" },
  danger: { stroke: "hsl(0 72% 51%)", bg: "hsl(0 72% 51% / 0.1)", label: "High Risk" },
};

const RiskGauge = ({ score, riskLevel, confidence }: RiskGaugeProps) => {
  const config = riskColors[riskLevel];
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="45"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="8"
          />
          <motion.circle
            cx="50" cy="50" r="45"
            fill="none"
            stroke={config.stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-3xl font-display font-bold text-foreground"
          >
            {score}
          </motion.span>
          <span className="text-xs text-muted-foreground">Risk Score</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="text-center"
      >
        <span
          className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{ background: config.bg, color: config.stroke }}
        >
          {config.label}
        </span>
        <p className="text-xs text-muted-foreground mt-2">
          AI Confidence: {confidence}%
        </p>
      </motion.div>
    </div>
  );
};

export default RiskGauge;
