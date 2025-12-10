import { Link } from "react-router-dom";
import { usePatients } from "@/hooks/useSupabase";
import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";

export default function Clients() {
  const { data: patients = [], isLoading, error } = usePatients();

  if (isLoading) return (
    <div className="container mx-auto px-4 py-12">
      <p className="text-muted-foreground">Loading clients...</p>
    </div>
  );

  if (error) return (
    <div className="container mx-auto px-4 py-12">
      <p className="text-destructive">Error loading clients.</p>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Clients</h1>
        <Button asChild>
          <Link to="/">Back Home</Link>
        </Button>
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <p className="text-sm text-muted-foreground">All registered clients</p>
        </div>
        <div className="divide-y divide-border">
          {patients.map((p: any) => (
            <Link to={`/client/${p.id}`} key={p.id} className="block p-4 hover:bg-muted/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    {p.initials}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{p.name}</p>
                    <p className="text-sm text-muted-foreground">{p.condition}</p>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{p.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{p.phone}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
