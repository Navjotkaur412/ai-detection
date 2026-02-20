import { useState } from "react";
import { motion } from "framer-motion";
import {
  Pill, Hash, User, AlertCircle, Search, Plus, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { medicines, detectPrescriptionRisks, DetectionResult } from "@/data/medicines";
import ResultsCard from "@/components/ResultsCard";

const PrescriptionCheck = () => {
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [age, setAge] = useState("");
  const [allergies, setAllergies] = useState("");
  const [otherMeds, setOtherMeds] = useState<string[]>([]);
  const [otherMedInput, setOtherMedInput] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [scanning, setScanning] = useState(false);

  const filteredMeds = medicines.filter((m) =>
    m.name.toLowerCase().includes(medicineName.toLowerCase())
  );

  const addOtherMed = () => {
    if (otherMedInput.trim() && !otherMeds.includes(otherMedInput.trim())) {
      setOtherMeds([...otherMeds, otherMedInput.trim()]);
      setOtherMedInput("");
    }
  };

  const handleCheck = () => {
    if (!medicineName || !dosage || !age) return;
    setScanning(true);
    setResult(null);

    setTimeout(() => {
      const res = detectPrescriptionRisks(
        medicineName,
        parseFloat(dosage),
        parseInt(age),
        allergies,
        otherMeds
      );
      setScanning(false);
      setResult(res);
    }, 2200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Prescription Safety Check
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Enter prescription details for AI-powered safety analysis
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card-elevated p-6 space-y-5"
        >
          {/* Medicine Name */}
          <div className="space-y-2 relative">
            <label className="text-sm font-medium text-foreground">Medicine Name</label>
            <div className="relative">
              <Pill className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={medicineName}
                onChange={(e) => {
                  setMedicineName(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                className="pl-10 h-11 bg-muted/50 border-border/50"
                placeholder="Search medicine..."
              />
            </div>
            {showDropdown && medicineName && filteredMeds.length > 0 && (
              <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-lg max-h-48 overflow-y-auto">
                {filteredMeds.map((m) => (
                  <button
                    key={m.name}
                    onClick={() => {
                      setMedicineName(m.name);
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-accent transition-colors flex items-center justify-between"
                  >
                    <span className="font-medium text-foreground">{m.name}</span>
                    <span className="text-xs text-muted-foreground">{m.category}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dosage */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Dosage (mg)</label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="pl-10 h-11 bg-muted/50 border-border/50"
                placeholder="Enter dosage in mg"
                min="0"
              />
            </div>
          </div>

          {/* Age */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Patient Age</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="pl-10 h-11 bg-muted/50 border-border/50"
                placeholder="Enter patient age"
                min="0"
                max="120"
              />
            </div>
          </div>

          {/* Allergies */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Known Allergies <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <div className="relative">
              <AlertCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                className="pl-10 h-11 bg-muted/50 border-border/50"
                placeholder="e.g. Penicillin, NSAID"
              />
            </div>
          </div>

          {/* Other medications */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Other Medications <span className="text-muted-foreground font-normal">(for interaction check)</span>
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Pill className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={otherMedInput}
                  onChange={(e) => setOtherMedInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addOtherMed())}
                  className="pl-10 h-11 bg-muted/50 border-border/50"
                  placeholder="Add medication..."
                />
              </div>
              <Button
                type="button"
                onClick={addOtherMed}
                variant="outline"
                size="icon"
                className="h-11 w-11 shrink-0"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {otherMeds.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {otherMeds.map((med) => (
                  <span
                    key={med}
                    className="inline-flex items-center gap-1 text-xs bg-accent text-accent-foreground px-3 py-1.5 rounded-full"
                  >
                    {med}
                    <button onClick={() => setOtherMeds(otherMeds.filter((m) => m !== med))}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <Button
            onClick={handleCheck}
            disabled={!medicineName || !dosage || !age || scanning}
            className="w-full h-12 gradient-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity"
          >
            <Search className="w-4 h-4 mr-2" />
            Analyze Prescription
          </Button>
        </motion.div>

        {/* Results */}
        <div>
          {(scanning || result) ? (
            <ResultsCard result={result!} scanning={scanning} />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
            >
              <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">
                Ready to Analyze
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Fill in the prescription details and click "Analyze Prescription" to run the AI safety detection engine.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrescriptionCheck;
