import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video, MapPin, Plus, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Appointment {
  id: string;
  patient: string;
  initials: string;
  time: string;
  type: string;
  mode: "in-person" | "video";
  status: "confirmed" | "pending" | "completed";
}

const appointments: Appointment[] = [
  {
    id: "1",
    patient: "John Smith",
    initials: "JS",
    time: "9:00 AM",
    type: "Annual Checkup",
    mode: "in-person",
    status: "completed",
  },
  {
    id: "2",
    patient: "Emily Davis",
    initials: "ED",
    time: "10:30 AM",
    type: "Follow-up",
    mode: "video",
    status: "confirmed",
  },
  {
    id: "3",
    patient: "Michael Brown",
    initials: "MB",
    time: "11:45 AM",
    type: "Consultation",
    mode: "in-person",
    status: "confirmed",
  },
  {
    id: "4",
    patient: "Sarah Wilson",
    initials: "SW",
    time: "2:00 PM",
    type: "Lab Results Review",
    mode: "video",
    status: "pending",
  },
  {
    id: "5",
    patient: "David Lee",
    initials: "DL",
    time: "3:30 PM",
    type: "Prescription Renewal",
    mode: "in-person",
    status: "pending",
  },
];

const statusStyles = {
  confirmed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  completed: "bg-muted text-muted-foreground",
};

export function AppointmentsSection() {
  const [selectedDate, setSelectedDate] = useState("today");

  return (
    <section id="appointments" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left - Header & Calendar */}
          <div className="lg:w-1/3 space-y-6">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Scheduling
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2">
                Manage Your Appointments
              </h2>
              <p className="text-muted-foreground mt-4">
                View, schedule, and manage all your appointments in one place.
                Never miss an important visit again.
              </p>
            </div>

            {/* Quick date selector */}
            <div className="flex gap-2">
              {["today", "tomorrow", "week"].map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    selectedDate === date
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {date.charAt(0).toUpperCase() + date.slice(1)}
                </button>
              ))}
            </div>

            {/* Mini calendar card */}
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground">
                  December 2024
                </h3>
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-2">
                {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                  <span key={i}>{day}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    className={cn(
                      "w-8 h-8 rounded-lg text-sm transition-all",
                      day === 4
                        ? "bg-primary text-primary-foreground font-semibold"
                        : [8, 12, 18, 23].includes(day)
                        ? "bg-primary/10 text-primary font-medium hover:bg-primary/20"
                        : "hover:bg-muted text-foreground"
                    )}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <Button variant="hero" className="w-full">
              <Plus className="w-5 h-5" />
              Schedule New Appointment
            </Button>
          </div>

          {/* Right - Appointments List */}
          <div className="lg:w-2/3">
            <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      Today's Schedule
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      December 4, 2024 • 5 appointments
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="divide-y divide-border">
                {appointments.map((apt, index) => (
                  <div
                    key={apt.id}
                    className="p-4 hover:bg-muted/30 transition-colors animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold">
                        {apt.initials}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-foreground truncate">
                            {apt.patient}
                          </h4>
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-xs font-medium",
                              statusStyles[apt.status]
                            )}
                          >
                            {apt.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {apt.type}
                        </p>
                      </div>

                      {/* Time & Mode */}
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {apt.time}
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-1.5 px-2 py-1 rounded-lg",
                            apt.mode === "video"
                              ? "bg-info/10 text-info"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          {apt.mode === "video" ? (
                            <Video className="w-4 h-4" />
                          ) : (
                            <MapPin className="w-4 h-4" />
                          )}
                          <span className="hidden sm:inline">
                            {apt.mode === "video" ? "Video" : "In-Person"}
                          </span>
                        </div>
                      </div>

                      {/* Action */}
                      <Button variant="soft" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
