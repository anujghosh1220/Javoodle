"use server";

import { redirect } from "next/navigation";
import { studentNameSchema } from "@/lib/validation/student";
import {
  createStudentSession,
  clearStudentSession,
} from "@/lib/student/session";
import { StudentNameTakenError } from "@/lib/student/name";
import { getStudentProfile } from "@/lib/tracks/data";

export interface StudentFormState {
  error?: string;
}

export async function enterJavoodle(
  _prev: StudentFormState,
  formData: FormData
): Promise<StudentFormState> {
  const parsed = studentNameSchema.safeParse(formData.get("name"));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check your name." };
  }

  try {
    const session = await createStudentSession(parsed.data);
    
    // Check if onboarding is already completed
    if (session.studentId) {
      const profile = await getStudentProfile(session.studentId);
      if (profile?.onboardingCompleted) {
        redirect("/dashboard");
      }
    }
    
    // Redirect to onboarding for new students or those without completed onboarding
    // Only if database is configured (cookie-only mode skips onboarding)
    if (session.persistent) {
      redirect("/onboarding");
    } else {
      redirect("/dashboard");
    }
  } catch (e) {
    if (e instanceof StudentNameTakenError) {
      return {
        error: "That name is already taken — please choose a different one.",
      };
    }
    return {
      error:
        "Couldn't reach the learning database. Please try again in a moment.",
    };
  }
}

export async function leaveJavoodle(): Promise<void> {
  await clearStudentSession();
  redirect("/");
}
