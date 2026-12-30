import { redirect } from "next/navigation";
import { getStudentSession } from "@/lib/student/session";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { getStudentProfile } from "@/lib/tracks/data";

export const instant = false;

export default async function OnboardingPage() {
  const session = await getStudentSession();
  if (!session) redirect("/");

  // Skip onboarding in cookie-only mode (database not configured)
  if (!session.persistent) {
    redirect("/dashboard");
  }

  // Check if onboarding is already completed
  if (session.studentId) {
    const profile = await getStudentProfile(session.studentId);
    if (profile?.onboardingCompleted) {
      redirect("/dashboard");
    }
  }

  return <OnboardingFlow studentId={session.studentId} displayName={session.displayName} />;
}
