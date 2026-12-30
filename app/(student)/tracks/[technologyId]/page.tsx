import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, Code2, Brain, FolderKanban, ChevronRight, Trophy, TrendingUp } from "lucide-react";
import { getStudentSession } from "@/lib/student/session";
import { getTechnologyById } from "@/lib/technologies/catalogue";
import { getStudentLearningTracks } from "@/lib/tracks/data";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { BackButton } from "@/components/student/BackButton";

export const metadata: Metadata = { title: "Learning Track" };
export const instant = false;

export default async function TrackDetailPage({ params }: { params: { technologyId: string } }) {
  const session = await getStudentSession();
  if (!session || !session.studentId) redirect("/");

  const technology = getTechnologyById(params.technologyId);
  if (!technology) redirect("/tracks");

  const learningTracks = await getStudentLearningTracks(session.studentId);
  const track = learningTracks.find((t) => t.technologyId === technology.id);

  if (!track) redirect("/tracks");

  return (
    <Reveal>
      <RevealItem>
        <PageHeader
          icon={BookOpen}
          title={`${technology.displayName} Learning Track`}
          description={`Master ${technology.displayName} with structured lessons, practice exercises, and projects.`}
        />
      </RevealItem>
      <RevealItem>
        <BackButton href="/tracks" label="Back to Tracks" />
      </RevealItem>

      {/* Track Overview */}
      <RevealItem>
        <Card glass className="p-6">
          <div className="flex items-start gap-4">
            <span className="text-5xl">{technology.icon}</span>
            <div className="flex-1">
              <h2 className="text-2xl font-extrabold text-ink-800">{technology.displayName}</h2>
              <p className="text-sm font-semibold text-ink-400 mt-1">{technology.description}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <div className="rounded-lg bg-cream-100 px-4 py-2">
                  <p className="text-2xl font-extrabold text-ink-800">{track.totalXp}</p>
                  <p className="text-xs font-bold text-ink-400 uppercase">Total XP</p>
                </div>
                <div className="rounded-lg bg-cream-100 px-4 py-2">
                  <p className="text-2xl font-extrabold text-ink-800">{track.currentLevel}</p>
                  <p className="text-xs font-bold text-ink-400 uppercase">Level</p>
                </div>
                <div className="rounded-lg bg-cream-100 px-4 py-2">
                  <p className="text-2xl font-extrabold text-ink-800">{track.lessonsCompleted}</p>
                  <p className="text-xs font-bold text-ink-400 uppercase">Lessons</p>
                </div>
                <div className="rounded-lg bg-cream-100 px-4 py-2">
                  <p className="text-2xl font-extrabold text-ink-800">{track.practiceCompleted}</p>
                  <p className="text-xs font-bold text-ink-400 uppercase">Practice</p>
                </div>
                <div className="rounded-lg bg-cream-100 px-4 py-2">
                  <p className="text-2xl font-extrabold text-ink-800">{track.projectsCompleted}</p>
                  <p className="text-xs font-bold text-ink-400 uppercase">Projects</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </RevealItem>

      {/* Learning Objectives */}
      <RevealItem>
        <section>
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-ink-400">What You&apos;ll Learn</h2>
          <Card glass className="p-5">
            <ul className="space-y-2">
              {technology.learningObjectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-sm font-semibold text-ink-600">
                  <span className="text-lav-400 mt-0.5">•</span>
                  {objective}
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </RevealItem>

      {/* Learning Activities */}
      <RevealItem>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technology.hasCoding && (
            <Link href={`/learn/${technology.id}`} className="block">
              <Card glass interactive className="flex flex-col items-center gap-3 p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lav-100 text-lav-500">
                  <BookOpen className="h-6 w-6" />
                </span>
                <h3 className="text-base font-extrabold text-ink-800">Lessons</h3>
                <p className="text-sm font-semibold text-ink-400">Structured learning content</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-extrabold text-lav-500">
                  Start <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Card>
            </Link>
          )}
          <Link href={`/practice/${technology.id}`} className="block">
            <Card glass interactive className="flex flex-col items-center gap-3 p-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun-100 text-sun-500">
                <Brain className="h-6 w-6" />
              </span>
              <h3 className="text-base font-extrabold text-ink-800">Practice</h3>
              <p className="text-sm font-semibold text-ink-400">Test your knowledge</p>
              <span className="mt-auto inline-flex items-center gap-1 text-xs font-extrabold text-sun-500">
                Start <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </Card>
          </Link>
          {technology.hasCoding && (
            <Link href={`/coding/${technology.id}`} className="block">
              <Card glass interactive className="flex flex-col items-center gap-3 p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-mint-500">
                  <Code2 className="h-6 w-6" />
                </span>
                <h3 className="text-base font-extrabold text-ink-800">Coding Lab</h3>
                <p className="text-sm font-semibold text-ink-400">Write and run code</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-extrabold text-mint-500">
                  Start <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Card>
            </Link>
          )}
          {technology.hasProjects && (
            <Link href={`/projects/${technology.id}`} className="block">
              <Card glass interactive className="flex flex-col items-center gap-3 p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lav-100 text-lav-500">
                  <FolderKanban className="h-6 w-6" />
                </span>
                <h3 className="text-base font-extrabold text-ink-800">Projects</h3>
                <p className="text-sm font-semibold text-ink-400">Build real applications</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-extrabold text-lav-500">
                  Start <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Card>
            </Link>
          )}
        </section>
      </RevealItem>

      {/* Progress Analytics */}
      <RevealItem>
        <section>
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-ink-400">Your Progress</h2>
          <Link href={`/growth/${technology.id}`} className="block">
            <Card glass interactive className="flex items-center gap-4 p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lav-100 text-lav-500">
                <TrendingUp className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h3 className="text-base font-extrabold text-ink-800">View Detailed Analytics</h3>
                <p className="text-sm font-semibold text-ink-400">Track your learning journey and identify areas for improvement</p>
              </div>
              <Trophy className="h-5 w-5 text-lav-400" />
            </Card>
          </Link>
        </section>
      </RevealItem>
    </Reveal>
  );
}
