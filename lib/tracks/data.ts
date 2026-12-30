/**
 * Learning Tracks Data Layer
 * Manages student enrollment in technologies and learning progress
 */

import "server-only";
import { isSupabaseConfigured, hasServiceRoleKey } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { TECHNOLOGIES, type Technology } from "@/lib/technologies/catalogue";
import type { ExperienceLevel, LearningObjective } from "@/lib/technologies/catalogue";

export interface LearningTrack {
  id: string;
  studentId: string;
  technologyId: string;
  technology: Technology;
  isPrimary: boolean;
  currentLevel: number;
  totalXp: number;
  lessonsCompleted: number;
  practiceCompleted: number;
  projectsCompleted: number;
  lastActivityAt: Date | null;
}

export interface StudentProfile {
  id: string;
  studentId: string;
  primaryTechnologyId: string;
  primaryTechnology: Technology;
  experienceLevel: ExperienceLevel;
  learningObjective: LearningObjective;
  onboardingCompleted: boolean;
}

function dbEnabled() {
  return isSupabaseConfigured() && hasServiceRoleKey();
}

/**
 * Get or create student profile
 */
export async function getStudentProfile(studentId: string): Promise<StudentProfile | null> {
  if (!dbEnabled()) return null;
  const admin = createAdminClient();

  const { data } = await admin
    .from("student_profiles")
    .select("*, technologies(*)")
    .eq("student_id", studentId)
    .maybeSingle();

  if (!data) return null;

  const technology = data.technologies as Technology | null;
  return {
    id: data.id,
    studentId: data.student_id,
    primaryTechnologyId: data.primary_technology_id,
    primaryTechnology: technology ?? TECHNOLOGIES[0],
    experienceLevel: data.experience_level as ExperienceLevel,
    learningObjective: data.learning_objective as LearningObjective,
    onboardingCompleted: data.onboarding_completed,
  };
}

/**
 * Create or update student profile
 */
export async function upsertStudentProfile(
  studentId: string,
  primaryTechnologyId: string,
  experienceLevel: ExperienceLevel,
  learningObjective: LearningObjective
): Promise<StudentProfile> {
  if (!dbEnabled()) {
    throw new Error("Database not configured");
  }

  const admin = createAdminClient();

  const { data, error } = await admin
    .from("student_profiles")
    .upsert({
      student_id: studentId,
      primary_technology_id: primaryTechnologyId,
      experience_level: experienceLevel,
      learning_objective: learningObjective,
      onboarding_completed: true,
    })
    .select("*, technologies(*)")
    .single();

  if (error || !data) {
    throw new Error("Failed to create student profile");
  }

  const technology = data.technologies as Technology | null;
  return {
    id: data.id,
    studentId: data.student_id,
    primaryTechnologyId: data.primary_technology_id,
    primaryTechnology: technology ?? TECHNOLOGIES[0],
    experienceLevel: data.experience_level as ExperienceLevel,
    learningObjective: data.learning_objective as LearningObjective,
    onboardingCompleted: data.onboarding_completed,
  };
}

/**
 * Get all learning tracks for a student
 */
export async function getStudentLearningTracks(studentId: string): Promise<LearningTrack[]> {
  if (!dbEnabled()) return [];
  const admin = createAdminClient();

  const { data } = await admin
    .from("learning_tracks")
    .select("*, technologies(*)")
    .eq("student_id", studentId)
    .order("is_primary", { ascending: false })
    .order("created_at", { ascending: false });

  if (!data) return [];

  return data.map((track) => {
    const technology = track.technologies as Technology | null;
    return {
      id: track.id,
      studentId: track.student_id,
      technologyId: track.technology_id,
      technology: technology ?? TECHNOLOGIES[0],
      isPrimary: track.is_primary,
      currentLevel: track.current_level,
      totalXp: track.total_xp,
      lessonsCompleted: track.lessons_completed,
      practiceCompleted: track.practice_completed,
      projectsCompleted: track.projects_completed,
      lastActivityAt: track.last_activity_at ? new Date(track.last_activity_at) : null,
    };
  });
}

/**
 * Enroll student in a technology track
 */
export async function enrollStudentInTrack(
  studentId: string,
  technologyId: string,
  isPrimary: boolean = false
): Promise<LearningTrack> {
  if (!dbEnabled()) {
    throw new Error("Database not configured");
  }

  const admin = createAdminClient();

  // If setting as primary, unset any existing primary
  if (isPrimary) {
    await admin
      .from("learning_tracks")
      .update({ is_primary: false })
      .eq("student_id", studentId)
      .eq("is_primary", true);
  }

  const { data, error } = await admin
    .from("learning_tracks")
    .upsert({
      student_id: studentId,
      technology_id: technologyId,
      is_primary: isPrimary,
      current_level: 1,
      total_xp: 0,
      lessons_completed: 0,
      practice_completed: 0,
      projects_completed: 0,
    })
    .select("*, technologies(*)")
    .single();

  if (error || !data) {
    throw new Error("Failed to enroll student in track");
  }

  const technology = data.technologies as Technology | null;
  return {
    id: data.id,
    studentId: data.student_id,
    technologyId: data.technology_id,
    technology: technology ?? TECHNOLOGIES[0],
    isPrimary: data.is_primary,
    currentLevel: data.current_level,
    totalXp: data.total_xp,
    lessonsCompleted: data.lessons_completed,
    practiceCompleted: data.practice_completed,
    projectsCompleted: data.projects_completed,
    lastActivityAt: data.last_activity_at ? new Date(data.last_activity_at) : null,
  };
}

/**
 * Update learning track progress
 */
export async function updateLearningTrackProgress(
  trackId: string,
  updates: {
    totalXp?: number;
    lessonsCompleted?: number;
    practiceCompleted?: number;
    projectsCompleted?: number;
  }
): Promise<void> {
  if (!dbEnabled()) return;
  const admin = createAdminClient();

  await admin
    .from("learning_tracks")
    .update({
      ...updates,
      last_activity_at: new Date().toISOString(),
    })
    .eq("id", trackId);
}

/**
 * Add technology-specific XP
 */
export async function addTechnologyXp(
  studentId: string,
  technologyId: string,
  amount: number,
  reason: string,
  refId?: string
): Promise<void> {
  if (!dbEnabled()) return;
  const admin = createAdminClient();

  // Add to technology-specific XP
  await admin.from("technology_xp_events").insert({
    student_id: studentId,
    technology_id: technologyId,
    amount,
    reason,
    ref_id: refId,
  });

  // Update learning track total XP
  const { data: track } = await admin
    .from("learning_tracks")
    .select("id, total_xp")
    .eq("student_id", studentId)
    .eq("technology_id", technologyId)
    .single();

  if (track) {
    await admin
      .from("learning_tracks")
      .update({
        total_xp: track.total_xp + amount,
        last_activity_at: new Date().toISOString(),
      })
      .eq("id", track.id);
  }
}

/**
 * Get technology-specific XP total
 */
export async function getTechnologyXp(studentId: string, technologyId: string): Promise<number> {
  if (!dbEnabled()) return 0;
  const admin = createAdminClient();

  const { data } = await admin
    .from("technology_xp_events")
    .select("amount")
    .eq("student_id", studentId)
    .eq("technology_id", technologyId);

  if (!data) return 0;

  return data.reduce((sum, event) => sum + event.amount, 0);
}
