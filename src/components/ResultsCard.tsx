import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle, XCircle, Brain, Lightbulb, Pill } from "lucide-react";
import { DetectionResult, RiskLevel } from "@/data/medicines";
import RiskGauge from "../../RiskGauge";

interface ResultsCardProps {
  result: DetectionResult;
  scanning: boolean;
}

const issueIcons: Record<string, React.ReactNode> = {
  overdose: <AlertTriangle className="w-4 h-4" />,
  allergy: <XCircle className="w-4 h-4" />,
  interaction: <Pill className="w-4 h-4" />,
  age: <AlertTriangle className="w-4 h-4" />,
};

const severityStyles: Record<RiskLevel, string> = {
  safe: "border-success/30 bg-success/5",
  warning: "border-warning/30 bg-warning/5",
  danger: "border-danger/30 bg-danger/5",
};

const ResultsCard = ({ result, scanning }: ResultsCardProps) => {
  return (
    <AnimatePresence mode="wait">
      {scanning ? (
        <motion.div
          key="scanning"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="glass-card-elevated p-8 scan-line"
        >
          <div className="flex flex-col items-center gap-4 py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center"
            >
              <Brain className="w-8 h-8 text-primary-foreground" />
            </motion.div>
            <div className="text-center">
              <h3 className="font-display font-semibold text-foreground">
                AI Safety Analysis in Progress
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Analyzing prescription against safety database...
              </p>
            </div>
            <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-primary rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="results"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Main result card */}
          <div className="glass-card-elevated p-8">
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-5 h-5 text-primary" />
              <h3 className="font-display font-semibold text-foreground">
                AI Safety Analysis Results
              </h3>
              <span className="ml-auto text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">
                AI Assisted Safety Detection
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Gauge */}
              <div className="flex justify-center">
                <RiskGauge
                  score={result.score}
                  riskLevel={result.riskLevel}
                  confidence={result.confidence}
                />
              </div>

              {/* Medicine info */}
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Medicine</p>
                  <p className="font-display font-semibold text-foreground text-lg">
                    {result.medicine.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {result.medicine.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Safe Dosage Range</p>
                  <p className="font-medium text-foreground">
                    {result.medicine.standardDoseRange}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Maximum Dose</p>
                  <p className="font-medium text-foreground">
                    {result.medicine.maxDoseMg} {result.medicine.unit}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* AI Insight */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-5 flex gap-3"
          >
            <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">AI Insight</p>
              <p className="text-sm text-muted-foreground">{result.insight}</p>
            </div>
          </motion.div>

          {/* Issues */}
          {result.issues.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-display font-semibold text-foreground text-sm">
                Detected Issues ({result.issues.length})
              </h4>
              {result.issues.map((issue, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={`p-4 rounded-xl border ${severityStyles[issue.severity]}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {issueIcons[issue.type]}
                    <span className="font-medium text-sm text-foreground">
                      {issue.message}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{issue.detail}</p>
                </motion.div>
              ))}
            </div>
          )}

          {result.issues.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-4 rounded-xl border border-success/30 bg-success/5 flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-success" />
              <p className="text-sm font-medium text-foreground">
                No safety concerns detected. Prescription appears within standard parameters.
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResultsCard;
