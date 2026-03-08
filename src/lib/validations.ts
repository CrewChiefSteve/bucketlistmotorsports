import { z } from "zod";

export const driverSignupSchema = z.object({
  participantType: z.literal("driver"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  preferredEvent: z.string().optional(),
  drivingExperience: z.enum(
    ["none", "street", "track-days", "amateur-racing", "professional"],
    { message: "Please select your experience level" }
  ),
  hasRacingLicense: z.string().optional(),
  message: z.string().optional(),
});

export const crewSignupSchema = z.object({
  participantType: z.literal("crew"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  preferredEvent: z.string().optional(),
  mechanicalExperience: z.enum(
    ["none", "hobbyist", "professional-mechanic", "motorsports-crew"],
    { message: "Please select your experience level" }
  ),
  physicalFitnessLevel: z.enum(["average", "good", "athletic", "competitive"], {
    message: "Please select your fitness level",
  }),
  message: z.string().optional(),
});

export const signupSchema = z.discriminatedUnion("participantType", [
  driverSignupSchema,
  crewSignupSchema,
]);

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.enum(["general", "events", "partnerships", "media", "other"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type DriverSignupData = z.infer<typeof driverSignupSchema>;
export type CrewSignupData = z.infer<typeof crewSignupSchema>;
export type SignupData = z.infer<typeof signupSchema>;
export type ContactData = z.infer<typeof contactSchema>;
