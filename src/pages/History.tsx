import { motion } from "framer-motion";
import { Clock, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const demoHistory = [
  { id: 1, medicine: "Ibuprofen", dosage: "4000mg", risk: "danger", date: "2026-02-20", patient: "Patient #1042" },
  { id: 2, medicine: "Amoxicillin", dosage: "500mg", risk: "safe", date: "2026-02-20", patient: "Patient #1038" },
  { id: 3, medicine: "Warfarin", dosage: "8mg", risk: "warning", date: "2026-02-19", patient: "Patient #1035" },
  { id: 4, medicine: "Metformin", dosage: "1000mg", risk: "safe", date: "2026-02-19", patient: "Patient #1029" },
  { id: 5, medicine: "Lisinopril", dosage: "100mg", risk: "danger", date: "2026-02-18", patient: "Patient #1024" },
];

const riskIcons = {
  safe: <CheckCircle className="w-4 h-4 text-success" />,
  warning: <AlertTriangle className="w-4 h-4 text-warning" />,
  danger: <XCircle className="w-4 h-4 text-danger" />,
};

const riskLabels = {
  safe: { text: "Safe", className: "bg-success/10 text-success" },
  warning: { text: "Warning", className: "bg-warning/10 text-warning" },
  danger: { text: "High Risk", className: "bg-danger/10 text-danger" },
};

const History = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-display font-bold text-foreground">Check History</h1>
      <p className="text-muted-foreground text-sm mt-1">Recent prescription safety analyses</p>
    </div>

    <div className="glass-card-elevated overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-6 py-3 text-muted-foreground font-medium">Date</th>
              <th className="text-left px-6 py-3 text-muted-foreground font-medium">Patient</th>
              <th className="text-left px-6 py-3 text-muted-foreground font-medium">Medicine</th>
              <th className="text-left px-6 py-3 text-muted-foreground font-medium">Dosage</th>
              <th className="text-left px-6 py-3 text-muted-foreground font-medium">Result</th>
            </tr>
          </thead>
          <tbody>
            {demoHistory.map((item, i) => {
              const label = riskLabels[item.risk as keyof typeof riskLabels];
              return (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                >
                  <td className="px-6 py-3.5 text-muted-foreground flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    {item.date}
                  </td>
                  <td className="px-6 py-3.5 font-medium text-foreground">{item.patient}</td>
                  <td className="px-6 py-3.5 text-foreground">{item.medicine}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{item.dosage}</td>
                  <td className="px-6 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${label.className}`}>
                      {riskIcons[item.risk as keyof typeof riskIcons]}
                      {label.text}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>

    <p className="text-xs text-muted-foreground text-center">
      Demo data — In production, history would be stored in a secure database
    </p>
  </div>
);

export default History;
