import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";
import { getStudentSession } from "@/lib/student/session";
import { redirect } from "next/navigation";
import { getStudentLearningTracks } from "@/lib/tracks/data";
import { TECHNOLOGIES, CATEGORY_LABELS, type TechnologyCategory } from "@/lib/technologies/catalogue";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { BackButton } from "@/components/student/BackButton";
import type { LearningTrack } from "@/lib/tracks/data";

export const metadata: Metadata = { title: "My Learning Tracks" };
export const instant = false;

export default async function TracksPage() {
  const session = await getStudentSession();
  if (!session || !session.studentId) redirect("/");

  const learningTracks = await getStudentLearningTracks(session.studentId);
  const enrolledTechIds = new Set(learningTracks.map((t) => t.technologyId));
  const availableTechs = TECHNOLOGIES.filter((t) => !enrolledTechIds.has(t.id));

  return (
    <Reveal>
      <RevealItem>
        <PageHeader
          icon={BookOpen}
          title="My Learning Tracks"
          description="Manage your technology learning journeys and add new tracks."
        />
      </RevealItem>
      <RevealItem>
        <BackButton href="/dashboard" label="Back to Dashboard" />
      </RevealItem>

      {/* Enrolled Tracks */}
      <RevealItem>
        <section>
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-ink-400">Your Tracks</h2>
          {learningTracks.length === 0 ? (
            <Card glass className="p-8 text-center">
              <p className="text-sm font-semibold text-ink-400">
                You haven&apos;t enrolled in any learning tracks yet. Browse available technologies below to get started!
              </p>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {learningTracks.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          )}
        </section>
      </RevealItem>

      {/* Available Technologies */}
      {availableTechs.length > 0 && (
        <RevealItem>
          <section className="mt-8">
            <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-ink-400">Add New Track</h2>
            <div className="space-y-6">
              {(["web", "programming", "database", "devtools", "advanced"] as TechnologyCategory[]).map((category) => {
                const categoryTechs = availableTechs.filter((t) => t.category === category);
                if (categoryTechs.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-ink-400 mb-3">
                      {CATEGORY_LABELS[category]}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {categoryTechs.map((tech) => (
                        <Link key={tech.id} href={`/tracks/add/${tech.id}`} className="block">
                          <Card glass interactive className="flex flex-col items-center gap-2 p-4 text-center">
                            <span className="text-3xl">{tech.icon}</span>
                            <span className="text-sm font-extrabold text-ink-800">{tech.displayName}</span>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </RevealItem>
      )}
    </Reveal>
  );
}

function TrackCard({ track }: { track: LearningTrack }) {
  const isActive = track.lastActivityAt && (new Date().getTime() - track.lastActivityAt.getTime()) < 7 * 24 * 60 * 60 * 1000;

  return (
    <Link href={`/tracks/${track.technologyId}`} className="block h-full">
      <Card glass interactive className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{track.technology.icon}</span>
            <div>
              <h3 className="text-base font-extrabold leading-snug text-ink-800">{track.technology.displayName}</h3>
              {track.isPrimary && (
                <Chip tone="lav" className="mt-1">Primary Track</Chip>
              )}
            </div>
          </div>
          {isActive && (
            <span className="px-2 py-1 rounded-full bg-mint-100 text-[10px] font-extrabold uppercase tracking-wider text-mint-500">Active</span>
          )}
        </div>
        <div className="mt-auto space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-ink-400">
            <span>Level {track.currentLevel}</span>
            <span>{track.totalXp} XP</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-cream-100 p-2">
              <p className="text-lg font-extrabold text-ink-800">{track.lessonsCompleted}</p>
              <p className="text-[10px] font-bold text-ink-400 uppercase">Lessons</p>
            </div>
            <div className="rounded-lg bg-cream-100 p-2">
              <p className="text-lg font-extrabold text-ink-800">{track.practiceCompleted}</p>
              <p className="text-[10px] font-bold text-ink-400 uppercase">Practice</p>
            </div>
            <div className="rounded-lg bg-cream-100 p-2">
              <p className="text-lg font-extrabold text-ink-800">{track.projectsCompleted}</p>
              <p className="text-[10px] font-bold text-ink-400 uppercase">Projects</p>
            </div>
          </div>
        </div>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-lav-500">
          View track <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </Card>
    </Link>
  );
}
