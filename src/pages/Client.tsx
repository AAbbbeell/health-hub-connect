import { useParams, Link } from "react-router-dom";
import { usePatient } from "@/hooks/useSupabase";
import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";

export default function Client() {
  const { id } = useParams();
  const { data: patient, isLoading, error } = usePatient(id);

  if (isLoading) return (
    <div className="container mx-auto px-4 py-12">
      <p className="text-muted-foreground">Loading client...</p>
    </div>
  );

  if (error || !patient) return (
    <div className="container mx-auto px-4 py-12">
      <p className="text-destructive">Client not found or error loading client.</p>
      <Button asChild>
        <Link to="/clients">Back to Clients</Link>
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">{patient.name}</h1>
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link to="/clients">Back to Clients</Link>
          </Button>
        </div>
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border p-6">
        <div className="flex items-center gap-6 mb-4">
          <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold text-xl">
            {patient.initials}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Age {patient.age} • Last visit {patient.last_visit}</p>
            <p className="mt-2 text-foreground">{patient.condition}</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{patient.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{patient.phone}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/10">
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="font-medium text-foreground mt-1">{patient.status}</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/10">
            <p className="text-sm text-muted-foreground">Risk Level</p>
            <p className="font-medium text-foreground mt-1 capitalize">{patient.risk_level}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
