import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupForm } from "@/components/forms/signup-form";

export const metadata: Metadata = {
  title: "Sign Up",
  description:
    "Sign up as a driver or crew member for once-in-a-lifetime motorsports experiences worldwide.",
};

function SignupContent({
  searchParams,
}: {
  searchParams: { type?: string; event?: string };
}) {
  return (
    <SignupForm
      defaultType={searchParams.type}
      defaultEvent={searchParams.event}
    />
  );
}

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; event?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Sign <span className="text-primary">Up</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Tell us about yourself and what racing experience you&apos;re
            looking for. We&apos;ll be in touch to plan your adventure.
          </p>
        </div>

        {/* Form */}
        <div className="p-6 md:p-8 rounded-lg border border-border bg-card">
          <Suspense>
            <SignupContent searchParams={params} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
