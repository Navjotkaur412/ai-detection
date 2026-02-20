import { motion } from "framer-motion";
import { Shield, ClipboardCheck, Activity, Database, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { medicines } from "@/data/medicines";

const stats = [
  {
    label: "Medicines in DB",
    value: medicines.length.toString(),
    icon: Database,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Detection Engine",
    value: "Active",
    icon: Activity,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    label: "Risk Categories",
    value: "4",
    icon: Shield,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    label: "AI Confidence",
    value: "95%+",
    icon: ClipboardCheck,
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
];

const DashboardHome = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold text-foreground">
          Welcome, {user?.name} 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          AI-Powered Prescription Safety Detection Dashboard
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5"
          >
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Link to="/dashboard/check" className="block">
          <div className="glass-card-elevated p-6 gradient-primary text-primary-foreground rounded-2xl hover:opacity-95 transition-opacity cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-xl mb-1">Start Prescription Check</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Analyze a prescription for dosage, allergy, and interaction risks
                </p>
              </div>
              <ArrowRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Medicine DB preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <h3 className="font-display font-semibold text-foreground mb-4">Medicine Database</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">Name</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Category</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Max Dose</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Allergy Risks</th>
              </tr>
            </thead>
            <tbody>
              {medicines.slice(0, 6).map((med) => (
                <tr key={med.name} className="border-b border-border/50">
                  <td className="py-2.5 font-medium text-foreground">{med.name}</td>
                  <td className="py-2.5 text-muted-foreground">{med.category}</td>
                  <td className="py-2.5 text-muted-foreground">{med.maxDoseMg} {med.unit}</td>
                  <td className="py-2.5">
                    {med.allergyConflicts.length > 0 ? (
                      <span className="text-xs bg-danger/10 text-danger px-2 py-0.5 rounded-full">
                        {med.allergyConflicts.join(", ")}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">None</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardHome;
