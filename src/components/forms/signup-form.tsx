"use client";

import { useActionState, useState } from "react";
import { submitSignup, type SignupState } from "@/actions/signup";
import { EVENTS } from "@/data/events";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2 } from "lucide-react";

const initialState: SignupState = { success: false, message: "" };

export function SignupForm({
  defaultType = "driver",
  defaultEvent = "",
}: {
  defaultType?: string;
  defaultEvent?: string;
}) {
  const [activeTab, setActiveTab] = useState(
    defaultType === "crew" ? "crew" : "driver"
  );
  const [state, formAction, isPending] = useActionState(
    submitSignup,
    initialState
  );

  if (state.success) {
    return (
      <div className="text-center py-12 space-y-4">
        <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
        <h3 className="text-2xl font-bold">Application Submitted!</h3>
        <p className="text-muted-foreground max-w-md mx-auto">{state.message}</p>
      </div>
    );
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-2 mb-8">
        <TabsTrigger value="driver" className="font-bold uppercase tracking-wider">
          Driver
        </TabsTrigger>
        <TabsTrigger value="crew" className="font-bold uppercase tracking-wider">
          Crew
        </TabsTrigger>
      </TabsList>

      {state.message && !state.success && (
        <div className="mb-6 p-4 rounded-md bg-destructive/10 border border-destructive/30 text-destructive text-sm">
          {state.message}
        </div>
      )}

      <TabsContent value="driver">
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="participantType" value="driver" />

          {/* Name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="d-firstName">First Name *</Label>
              <Input id="d-firstName" name="firstName" required placeholder="John" />
              {state.errors?.firstName && (
                <p className="text-xs text-destructive">{state.errors.firstName[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="d-lastName">Last Name *</Label>
              <Input id="d-lastName" name="lastName" required placeholder="Doe" />
              {state.errors?.lastName && (
                <p className="text-xs text-destructive">{state.errors.lastName[0]}</p>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="d-email">Email *</Label>
              <Input id="d-email" name="email" type="email" required placeholder="john@example.com" />
              {state.errors?.email && (
                <p className="text-xs text-destructive">{state.errors.email[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="d-phone">Phone *</Label>
              <Input id="d-phone" name="phone" type="tel" required placeholder="(555) 123-4567" />
              {state.errors?.phone && (
                <p className="text-xs text-destructive">{state.errors.phone[0]}</p>
              )}
            </div>
          </div>

          {/* Preferred Event */}
          <div className="space-y-2">
            <Label htmlFor="d-event">Preferred Experience</Label>
            <select
              id="d-event"
              name="preferredEvent"
              defaultValue={defaultEvent}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select an experience (optional)</option>
              {EVENTS.filter((e) => e.isActive).map((event) => (
                <option key={event.slug} value={event.slug}>
                  {event.name}
                </option>
              ))}
            </select>
          </div>

          {/* Driving Experience */}
          <div className="space-y-2">
            <Label htmlFor="d-experience">Driving Experience *</Label>
            <select
              id="d-experience"
              name="drivingExperience"
              required
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select your experience level</option>
              <option value="none">No track experience</option>
              <option value="street">Street driving only</option>
              <option value="track-days">Track days / HPDE</option>
              <option value="amateur-racing">Amateur racing</option>
              <option value="professional">Professional racing</option>
            </select>
            {state.errors?.drivingExperience && (
              <p className="text-xs text-destructive">{state.errors.drivingExperience[0]}</p>
            )}
          </div>

          {/* Racing License */}
          <div className="space-y-2">
            <Label htmlFor="d-license">Racing License (if applicable)</Label>
            <Input id="d-license" name="hasRacingLicense" placeholder="e.g., SCCA, NASA, FIA, etc." />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="d-message">Tell Us About Yourself</Label>
            <Textarea
              id="d-message"
              name="message"
              placeholder="What racing experiences are you dreaming about? Any specific goals or questions?"
              rows={4}
            />
          </div>

          <Button
            type="submit"
            disabled={isPending}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider"
          >
            {isPending ? "Submitting..." : "Submit Driver Application"}
          </Button>
        </form>
      </TabsContent>

      <TabsContent value="crew">
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="participantType" value="crew" />

          {/* Name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="c-firstName">First Name *</Label>
              <Input id="c-firstName" name="firstName" required placeholder="Jane" />
              {state.errors?.firstName && (
                <p className="text-xs text-destructive">{state.errors.firstName[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-lastName">Last Name *</Label>
              <Input id="c-lastName" name="lastName" required placeholder="Smith" />
              {state.errors?.lastName && (
                <p className="text-xs text-destructive">{state.errors.lastName[0]}</p>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="c-email">Email *</Label>
              <Input id="c-email" name="email" type="email" required placeholder="jane@example.com" />
              {state.errors?.email && (
                <p className="text-xs text-destructive">{state.errors.email[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-phone">Phone *</Label>
              <Input id="c-phone" name="phone" type="tel" required placeholder="(555) 123-4567" />
              {state.errors?.phone && (
                <p className="text-xs text-destructive">{state.errors.phone[0]}</p>
              )}
            </div>
          </div>

          {/* Preferred Event */}
          <div className="space-y-2">
            <Label htmlFor="c-event">Preferred Experience</Label>
            <select
              id="c-event"
              name="preferredEvent"
              defaultValue={defaultEvent}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select an experience (optional)</option>
              {EVENTS.filter((e) => e.isActive).map((event) => (
                <option key={event.slug} value={event.slug}>
                  {event.name}
                </option>
              ))}
            </select>
          </div>

          {/* Mechanical Experience */}
          <div className="space-y-2">
            <Label htmlFor="c-mechanical">Mechanical Experience *</Label>
            <select
              id="c-mechanical"
              name="mechanicalExperience"
              required
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select your experience level</option>
              <option value="none">No mechanical experience</option>
              <option value="hobbyist">Hobbyist / DIY</option>
              <option value="professional-mechanic">Professional mechanic</option>
              <option value="motorsports-crew">Motorsports crew experience</option>
            </select>
            {state.errors?.mechanicalExperience && (
              <p className="text-xs text-destructive">{state.errors.mechanicalExperience[0]}</p>
            )}
          </div>

          {/* Physical Fitness */}
          <div className="space-y-2">
            <Label htmlFor="c-fitness">Physical Fitness Level *</Label>
            <select
              id="c-fitness"
              name="physicalFitnessLevel"
              required
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select your fitness level</option>
              <option value="average">Average</option>
              <option value="good">Good</option>
              <option value="athletic">Athletic</option>
              <option value="competitive">Competitive athlete</option>
            </select>
            {state.errors?.physicalFitnessLevel && (
              <p className="text-xs text-destructive">{state.errors.physicalFitnessLevel[0]}</p>
            )}
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="c-message">Tell Us About Yourself</Label>
            <Textarea
              id="c-message"
              name="message"
              placeholder="What crew experiences interest you? Any mechanical skills or racing background?"
              rows={4}
            />
          </div>

          <Button
            type="submit"
            disabled={isPending}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider"
          >
            {isPending ? "Submitting..." : "Submit Crew Application"}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
