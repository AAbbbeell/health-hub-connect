import { Button } from "@/components/ui/button";
import { Bell, Pill, Syringe, Heart, Droplet, Plus, Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReminders, useToggleReminder } from "@/hooks/useSupabase";

interface Reminder {
  id: string;
  title: string;
  description: string;
  time: string;
  icon_name: string;
  category: "medication" | "appointment" | "checkup" | "lifestyle";
  completed: boolean;
}

// Map icon names from database to components
const iconMap = {
  Pill,
  Syringe,
  Heart,
  Droplet,
};

const categoryColors = {
  medication: "bg-primary/10 text-primary border-primary/20",
  appointment: "bg-accent/10 text-accent border-accent/20",
  checkup: "bg-info/10 text-info border-info/20",
  lifestyle: "bg-success/10 text-success border-success/20",
};

export function RemindersSection() {
  const { data: reminders = [], isLoading, error } = useReminders();
  const toggleReminderMutation = useToggleReminder();

  const toggleReminder = (id: string, currentStatus: boolean) => {
    toggleReminderMutation.mutate({ id, completed: !currentStatus });
  };

  if (isLoading) {
    return (
      <section id="reminders" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            <p className="text-muted-foreground">Loading reminders...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="reminders" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            <p className="text-destructive">Error loading reminders. Please check your Supabase configuration.</p>
          </div>
        </div>
      </section>
    );
  }

  const completedCount = reminders.filter((r) => r.completed).length;
  const progress = reminders.length > 0 ? (completedCount / reminders.length) * 100 : 0;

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
                    {completedCount} of {reminders.length} completed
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
                    {reminders.length - completedCount}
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
                  { name: "Medication", count: reminders.filter(r => r.category === 'medication').length, category: "medication" as const },
                  { name: "Appointments", count: reminders.filter(r => r.category === 'appointment').length, category: "appointment" as const },
                  { name: "Health Checks", count: reminders.filter(r => r.category === 'checkup').length, category: "checkup" as const },
                  { name: "Lifestyle", count: reminders.filter(r => r.category === 'lifestyle').length, category: "lifestyle" as const },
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
                {reminders.map((reminder, index) => {
                  const IconComponent = iconMap[reminder.icon_name as keyof typeof iconMap] || Pill;
                  return (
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
                        onClick={() => toggleReminder(reminder.id, reminder.completed)}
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
                        <IconComponent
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
                );})}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
