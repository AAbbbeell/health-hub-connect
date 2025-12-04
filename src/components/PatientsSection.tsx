import { Button } from "@/components/ui/button";
import { Search, Filter, MoreHorizontal, Phone, Mail, FileText, TrendingUp, Users, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface Patient {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  age: number;
  lastVisit: string;
  condition: string;
  status: "active" | "new" | "follow-up";
  riskLevel: "low" | "medium" | "high";
}

const patients: Patient[] = [
  {
    id: "1",
    name: "John Smith",
    initials: "JS",
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    age: 45,
    lastVisit: "Dec 1, 2024",
    condition: "Hypertension",
    status: "active",
    riskLevel: "medium",
  },
  {
    id: "2",
    name: "Emily Davis",
    initials: "ED",
    email: "emily.davis@email.com",
    phone: "(555) 234-5678",
    age: 32,
    lastVisit: "Nov 28, 2024",
    condition: "Diabetes Type 2",
    status: "follow-up",
    riskLevel: "high",
  },
  {
    id: "3",
    name: "Michael Brown",
    initials: "MB",
    email: "m.brown@email.com",
    phone: "(555) 345-6789",
    age: 58,
    lastVisit: "Nov 25, 2024",
    condition: "Annual Checkup",
    status: "active",
    riskLevel: "low",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    initials: "SW",
    email: "sarah.w@email.com",
    phone: "(555) 456-7890",
    age: 28,
    lastVisit: "Dec 3, 2024",
    condition: "Prenatal Care",
    status: "new",
    riskLevel: "low",
  },
  {
    id: "5",
    name: "David Lee",
    initials: "DL",
    email: "david.lee@email.com",
    phone: "(555) 567-8901",
    age: 67,
    lastVisit: "Nov 20, 2024",
    condition: "Cardiac Monitoring",
    status: "follow-up",
    riskLevel: "high",
  },
];

const statusColors = {
  active: "bg-success/10 text-success",
  new: "bg-info/10 text-info",
  "follow-up": "bg-warning/10 text-warning",
};

const riskColors = {
  low: "bg-success",
  medium: "bg-warning",
  high: "bg-destructive",
};

export function PatientsSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="patients" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left - Stats Cards */}
          <div className="lg:w-1/4 space-y-4">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Patient Management
              </span>
              <h2 className="font-display text-3xl font-bold text-foreground mt-2">
                Patient Records
              </h2>
            </div>

            {/* Stats */}
            <div className="grid gap-4">
              {[
                {
                  icon: Users,
                  label: "Total Patients",
                  value: "1,248",
                  change: "+12%",
                  color: "primary",
                },
                {
                  icon: UserPlus,
                  label: "New This Month",
                  value: "32",
                  change: "+8%",
                  color: "info",
                },
                {
                  icon: TrendingUp,
                  label: "Avg. Visits/Month",
                  value: "4.2",
                  change: "+5%",
                  color: "success",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card rounded-xl p-4 shadow-card border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        stat.color === "primary"
                          ? "bg-primary/10"
                          : stat.color === "info"
                          ? "bg-info/10"
                          : "bg-success/10"
                      )}
                    >
                      <stat.icon
                        className={cn(
                          "w-5 h-5",
                          stat.color === "primary"
                            ? "text-primary"
                            : stat.color === "info"
                            ? "text-info"
                            : "text-success"
                        )}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-display font-bold text-foreground">
                          {stat.value}
                        </span>
                        <span className="text-xs text-success font-medium">
                          {stat.change}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="hero" className="w-full">
              <UserPlus className="w-5 h-5" />
              Add New Patient
            </Button>
          </div>

          {/* Right - Patient Table */}
          <div className="lg:w-3/4">
            <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
              {/* Search & Filter */}
              <div className="p-4 border-b border-border">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search patients..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <Button variant="outline" size="default">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/30">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Patient
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                        Contact
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Condition
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                        Risk
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredPatients.map((patient, index) => (
                      <tr
                        key={patient.id}
                        className="hover:bg-muted/20 transition-colors animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                              {patient.initials}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">
                                {patient.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Age {patient.age} • {patient.lastVisit}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Mail className="w-3.5 h-3.5" />
                              <span className="truncate max-w-[150px]">
                                {patient.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Phone className="w-3.5 h-3.5" />
                              {patient.phone}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-foreground">
                            {patient.condition}
                          </span>
                        </td>
                        <td className="px-4 py-4 hidden sm:table-cell">
                          <span
                            className={cn(
                              "px-2.5 py-1 rounded-full text-xs font-medium",
                              statusColors[patient.status]
                            )}
                          >
                            {patient.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 hidden lg:table-cell">
                          <div className="flex items-center gap-2">
                            <div
                              className={cn(
                                "w-2 h-2 rounded-full",
                                riskColors[patient.riskLevel]
                              )}
                            />
                            <span className="text-sm text-muted-foreground capitalize">
                              {patient.riskLevel}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <FileText className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="p-4 border-t border-border flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredPatients.length} of {patients.length} patients
                </p>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="soft" size="sm">
                    1
                  </Button>
                  <Button variant="ghost" size="sm">
                    2
                  </Button>
                  <Button variant="ghost" size="sm">
                    3
                  </Button>
                  <Button variant="ghost" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
