import { Button } from "@/components/ui/button";
import { Calendar, Shield, Clock, ArrowRight } from "lucide-react";

const features = [
  { icon: Calendar, text: "Easy Scheduling" },
  { icon: Shield, text: "HIPAA Compliant" },
  { icon: Clock, text: "24/7 Access" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Healthcare Made Simple
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Your Health,{" "}
              <span className="text-gradient">Organized</span>{" "}
              & Accessible
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Schedule appointments, receive timely health reminders, and manage
              patient data all in one secure, intuitive platform designed for
              modern healthcare.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="xl">
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl">
                Learn More
              </Button>
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-4 pt-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              {features.map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card shadow-card"
                >
                  <feature.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative lg:pl-8 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="relative">
              {/* Main card */}
              <div className="bg-card rounded-2xl shadow-xl p-6 border border-border">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Welcome back</p>
                    <h3 className="font-display font-semibold text-xl text-foreground">
                      Dr. Sarah Chen
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                    SC
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Today", value: "8", subtext: "Appointments" },
                    { label: "Pending", value: "3", subtext: "Reminders" },
                    { label: "Active", value: "156", subtext: "Patients" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-3 rounded-xl bg-muted/50"
                    >
                      <p className="text-2xl font-display font-bold text-primary">
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {stat.subtext}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Upcoming appointment preview */}
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Next: John Smith</p>
                      <p className="text-sm text-muted-foreground">
                        10:30 AM - General Checkup
                      </p>
                    </div>
                    <Button variant="soft" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating card - reminder */}
              <div className="absolute -top-4 -right-4 bg-card rounded-xl shadow-lg p-4 border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Reminder</p>
                    <p className="text-sm font-medium text-foreground">
                      Take medication
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
