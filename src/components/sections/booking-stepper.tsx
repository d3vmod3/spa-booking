"use client";

import { Calendar, Check, Clock, Sparkles, UserRound } from "lucide-react";
import { useState } from "react";

import { services } from "@/data/services";
import { therapists } from "@/data/therapists";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  { label: "Treatment", icon: Sparkles },
  { label: "Therapist", icon: UserRound },
  { label: "Time", icon: Calendar },
  { label: "Confirm", icon: Check },
];

const times = ["9:30 AM", "11:00 AM", "1:30 PM", "3:00 PM", "5:30 PM"];

export function BookingStepper() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(services[0].title);
  const [therapist, setTherapist] = useState(therapists[0].name);
  const [time, setTime] = useState(times[1]);

  return (
    <Card className="mx-auto max-w-5xl overflow-hidden bg-white/90">
      <div className="grid border-b border-border md:grid-cols-4">
        {steps.map((item, index) => {
          const Icon = item.icon;
          const active = index <= step;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setStep(index)}
              className={cn(
                "flex items-center gap-3 border-b border-border px-5 py-4 text-left transition last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0",
                active ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:bg-accent",
              )}
            >
              <span className={cn("grid h-9 w-9 place-items-center rounded-full border", active ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.75fr]">
        <div>
          {step === 0 ? (
            <div>
              <h2 className="font-serif text-3xl">Choose your treatment</h2>
              <div className="mt-6 grid gap-3">
                {services.slice(0, 4).map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setService(item.title)}
                    className={cn(
                      "rounded-lg border p-4 text-left transition",
                      service === item.title ? "border-primary bg-primary/10" : "border-border hover:bg-accent",
                    )}
                  >
                    <span className="font-medium">{item.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {item.duration} · {item.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div>
              <h2 className="font-serif text-3xl">Select a therapist</h2>
              <div className="mt-6 grid gap-3">
                {therapists.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setTherapist(item.name)}
                    className={cn(
                      "rounded-lg border p-4 text-left transition",
                      therapist === item.name ? "border-primary bg-primary/10" : "border-border hover:bg-accent",
                    )}
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{item.role}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <h2 className="font-serif text-3xl">Pick a preferred time</h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {times.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTime(item)}
                    className={cn(
                      "flex h-14 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition",
                      time === item ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent",
                    )}
                  >
                    <Clock className="h-4 w-4" />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <h2 className="font-serif text-3xl">Review your visit</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                This is a UI-only booking flow. In a production build, this step
                would collect guest details and connect to availability.
              </p>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
            >
              {step === steps.length - 1 ? "Request Appointment" : "Continue"}
            </Button>
          </div>
        </div>

        <aside className="rounded-lg bg-[#f6efe7] p-6">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-primary">
            Summary
          </p>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-sm text-muted-foreground">Treatment</dt>
              <dd className="mt-1 font-medium">{service}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Therapist</dt>
              <dd className="mt-1 font-medium">{therapist}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Preferred time</dt>
              <dd className="mt-1 font-medium">{time}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Card>
  );
}
