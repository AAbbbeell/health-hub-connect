import { Button } from "@/components/ui/button";
import { Bell, Pill, Syringe, Heart, Droplet, Plus, Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface Reminder {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: typeof Pill;
  category: "medication" | "appointment" | "checkup" | "lifestyle";
  completed: boolean;
}

const reminders: Reminder[] = [
  {
    id: "1",
    title: "Take Lisinopril",
    description: "Blood pressure medication - 10mg",
    time: "8:00 AM",
    icon: Pill,
    category: "medication",
    completed: true,
  },
  {
    id: "2",
    title: "Blood Sugar Check",
    description: "Post-breakfast glucose reading",
    time: "9:30 AM",
    icon: Droplet,
    category: "checkup",
    completed: true,
  },
  {
    id: "3",
    title: "Flu Vaccination",
    description: "Annual flu shot reminder",
    time: "2:00 PM",
    icon: Syringe,
    category: "appointment",
    completed: false,
  },
  {
    id: "4",
    title: "Evening Walk",
    description: "30 minutes cardio exercise",
    time: "6:00 PM",
    icon: Heart,
    category: "lifestyle",
    completed: false,
  },
  {
    id: "5",
    title: "Take Metformin",
    description: "Diabetes medication - 500mg",
    time: "8:00 PM",
    icon: Pill,
    category: "medication",
    completed: false,
  },
];

const categoryColors = {
  medication: "bg-primary/10 text-primary border-primary/20",
  appointment: "bg-accent/10 text-accent border-accent/20",
  checkup: "bg-info/10 text-info border-info/20",
  lifestyle: "bg-success/10 text-success border-success/20",
};

export function RemindersSection() {
  const [reminderList, setReminderList] = useState(reminders);

  const toggleReminder = (id: string) => {
    setReminderList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r))
    );
  };

  const completedCount = reminderList.filter((r) => r.completed).length;
  const progress = (completedCount / reminderList.length) * 100;

  return (
    <section id="reminders" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Health Reminders
          </span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2">
            Stay on Track with Your Health
          </h2>
          <p className="text-muted-foreground mt-4">
            Personalized reminders for medications, appointments, and healthy
            habits to keep you at your best.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progress Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <Bell className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">
                    Today's Progress
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {completedCount} of {reminderList.length} completed
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative h-3 bg-muted rounded-full overflow-hidden mb-4">
                <div
                  className="absolute inset-y-0 left-0 gradient-primary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-success/10 text-center">
                  <p className="text-2xl font-display font-bold text-success">
                    {completedCount}
                  </p>
                  <p className="text-xs text-muted-foreground">Done</p>
                </div>
                <div className="p-3 rounded-xl bg-warning/10 text-center">
                  <p className="text-2xl font-display font-bold text-warning">
                    {reminderList.length - completedCount}
                  </p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <h3 className="font-display font-semibold text-foreground mb-4">
                Categories
              </h3>
              <div className="space-y-2">
                {[
                  { name: "Medication", count: 2, category: "medication" as const },
                  { name: "Appointments", count: 1, category: "appointment" as const },
                  { name: "Health Checks", count: 1, category: "checkup" as const },
                  { name: "Lifestyle", count: 1, category: "lifestyle" as const },
                ].map((cat) => (
                  <div
                    key={cat.name}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border",
                      categoryColors[cat.category]
                    )}
                  >
                    <span className="font-medium">{cat.name}</span>
                    <span className="text-sm">{cat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="hero" className="w-full">
              <Plus className="w-5 h-5" />
              Add New Reminder
            </Button>
          </div>

          {/* Reminders List */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <h3 className="font-display font-semibold text-lg text-foreground">
                  Today's Reminders
                </h3>
                <p className="text-sm text-muted-foreground">
                  December 4, 2024
                </p>
              </div>

              <div className="divide-y divide-border">
                {reminderList.map((reminder, index) => (
                  <div
                    key={reminder.id}
                    className={cn(
                      "p-4 transition-all animate-fade-in",
                      reminder.completed
                        ? "bg-muted/30 opacity-70"
                        : "hover:bg-muted/20"
                    )}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleReminder(reminder.id)}
                        className={cn(
                          "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                          reminder.completed
                            ? "bg-success border-success"
                            : "border-border hover:border-primary"
                        )}
                      >
                        {reminder.completed && (
                          <Check className="w-4 h-4 text-success-foreground" />
                        )}
                      </button>

                      {/* Icon */}
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          categoryColors[reminder.category].split(" ")[0]
                        )}
                      >
                        <reminder.icon
                          className={cn(
                            "w-5 h-5",
                            categoryColors[reminder.category].split(" ")[1]
                          )}
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <h4
                          className={cn(
                            "font-medium",
                            reminder.completed
                              ? "text-muted-foreground line-through"
                              : "text-foreground"
                          )}
                        >
                          {reminder.title}
                        </h4>
                        <p className="text-sm text-muted-foreground truncate">
                          {reminder.description}
                        </p>
                      </div>

                      {/* Time */}
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {reminder.time}
                      </div>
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
