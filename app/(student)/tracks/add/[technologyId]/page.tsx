import { redirect } from "next/navigation";
import { getStudentSession } from "@/lib/student/session";
import { getTechnologyById } from "@/lib/technologies/catalogue";
import { enrollStudentInTrack } from "@/lib/tracks/data";
import { revalidatePath } from "next/cache";

export default async function AddTrackPage({ params }: { params: { technologyId: string } }) {
  const session = await getStudentSession();
  if (!session?.studentId) redirect("/");

  const technology = getTechnologyById(params.technologyId);
  if (!technology) redirect("/tracks");

  // Enroll the student in the track
  await enrollStudentInTrack(session.studentId, technology.id, false);

  // Revalidate the tracks page
  revalidatePath("/tracks");

  redirect(`/tracks/${technology.id}`);
}
