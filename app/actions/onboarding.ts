"use server";

import { redirect } from "next/navigation";
import { getStudentSession } from "@/lib/student/session";
import { upsertStudentProfile, enrollStudentInTrack } from "@/lib/tracks/data";
import type { ExperienceLevel, LearningObjective } from "@/lib/technologies/catalogue";

export async function completeOnboarding(data: {
  primaryTechnologyId: string;
  experienceLevel: ExperienceLevel;
  learningObjective: LearningObjective;
}) {
  const session = await getStudentSession();
  if (!session?.studentId) {
    throw new Error("No active session");
  }

  // Create or update student profile
  await upsertStudentProfile(
    session.studentId,
    data.primaryTechnologyId,
    data.experienceLevel,
    data.learningObjective
  );

  // Enroll in primary technology track
  await enrollStudentInTrack(session.studentId, data.primaryTechnologyId, true);

  redirect("/dashboard");
}
