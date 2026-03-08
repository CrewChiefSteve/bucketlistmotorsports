"use server";

import { writeFile, readFile } from "fs/promises";
import path from "path";
import { contactSchema } from "@/lib/validations";

export type ContactState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const raw: Record<string, unknown> = {};
  formData.forEach((value, key) => {
    raw[key] = value;
  });

  const result = contactSchema.safeParse(raw);
  if (!result.success) {
    return {
      success: false,
      message: "Please fix the errors in the form.",
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    const filePath = path.join(process.cwd(), "submissions.json");
    let existing: unknown[] = [];
    try {
      const content = await readFile(filePath, "utf-8");
      existing = JSON.parse(content);
    } catch {
      // File doesn't exist yet
    }
    existing.push({
      type: "contact",
      ...result.data,
      timestamp: new Date().toISOString(),
    });
    await writeFile(filePath, JSON.stringify(existing, null, 2));

    return {
      success: true,
      message: "Thank you for reaching out! We'll get back to you soon.",
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
