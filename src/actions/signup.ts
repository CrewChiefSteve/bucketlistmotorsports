"use server";

import { writeFile, readFile } from "fs/promises";
import path from "path";
import { signupSchema } from "@/lib/validations";

export type SignupState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitSignup(
  _prevState: SignupState,
  formData: FormData
): Promise<SignupState> {
  const raw: Record<string, unknown> = {};
  formData.forEach((value, key) => {
    raw[key] = value;
  });

  const result = signupSchema.safeParse(raw);
  if (!result.success) {
    return {
      success: false,
      message: "Please fix the errors in the form.",
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    // Log to JSON file for MVP
    const filePath = path.join(process.cwd(), "submissions.json");
    let existing: unknown[] = [];
    try {
      const content = await readFile(filePath, "utf-8");
      existing = JSON.parse(content);
    } catch {
      // File doesn't exist yet
    }
    existing.push({
      type: "signup",
      ...result.data,
      timestamp: new Date().toISOString(),
    });
    await writeFile(filePath, JSON.stringify(existing, null, 2));

    return {
      success: true,
      message:
        "Your application has been submitted! We'll be in touch soon to discuss your experience.",
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again or contact us directly.",
    };
  }
}
