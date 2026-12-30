"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Check, Sparkles, BookOpen, Briefcase, GraduationCap, Code, Heart } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TECHNOLOGIES, CATEGORY_LABELS, EXPERIENCE_LEVEL_LABELS, LEARNING_OBJECTIVE_LABELS, type ExperienceLevel, type LearningObjective, type TechnologyCategory } from "@/lib/technologies/catalogue";
import { completeOnboarding } from "@/app/actions/onboarding";

interface OnboardingFlowProps {
  studentId: string | null;
  displayName: string;
}

const STEPS = ["welcome", "technology", "experience", "objective", "complete"] as const;
type Step = (typeof STEPS)[number];

export function OnboardingFlow({ displayName }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>("welcome");
  const [selectedTechnology, setSelectedTechnology] = useState<string | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel | null>(null);
  const [learningObjective, setLearningObjective] = useState<LearningObjective | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentStepIndex = STEPS.indexOf(currentStep);

  const handleNext = async () => {
    setError(null);

    if (currentStep === "welcome") {
      setCurrentStep("technology");
    } else if (currentStep === "technology") {
      if (!selectedTechnology) {
        setError("Please select a technology to learn");
        return;
      }
      setCurrentStep("experience");
    } else if (currentStep === "experience") {
      if (!experienceLevel) {
        setError("Please select your experience level");
        return;
      }
      setCurrentStep("objective");
    } else if (currentStep === "objective") {
      if (!learningObjective) {
        setError("Please select your learning objective");
        return;
      }
      await submitOnboarding();
    }
  };

  const handleBack = () => {
    setError(null);
    if (currentStepIndex > 0) {
      setCurrentStep(STEPS[currentStepIndex - 1]);
    }
  };

  const submitOnboarding = async () => {
    if (!selectedTechnology || !experienceLevel || !learningObjective) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await completeOnboarding({
        primaryTechnologyId: selectedTechnology,
        experienceLevel,
        learningObjective,
      });
      setCurrentStep("complete");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to complete onboarding");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-100 via-lav-50 to-mint-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <Card glass className="p-8 md:p-12">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {STEPS.slice(0, -1).map((step, index) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                      index <= currentStepIndex
                        ? "bg-lav-500 text-white"
                        : "bg-cream-200 text-ink-400"
                    }`}
                  >
                    {index < currentStepIndex ? <Check className="h-4 w-4" /> : index + 1}
                  </div>
                  {index < STEPS.slice(0, -1).length - 1 && (
                    <div
                      className={`w-12 h-1 mx-2 transition-colors ${
                        index < currentStepIndex ? "bg-lav-500" : "bg-cream-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {currentStep === "welcome" && (
              <WelcomeStep displayName={displayName} onNext={handleNext} />
            )}
            {currentStep === "technology" && (
              <TechnologyStep
                selected={selectedTechnology}
                onSelect={setSelectedTechnology}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {currentStep === "experience" && (
              <ExperienceStep
                selected={experienceLevel}
                onSelect={setExperienceLevel}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {currentStep === "objective" && (
              <ObjectiveStep
                selected={learningObjective}
                onSelect={setLearningObjective}
                onNext={handleNext}
                onBack={handleBack}
                isSubmitting={isSubmitting}
              />
            )}
            {currentStep === "complete" && <CompleteStep />}
          </AnimatePresence>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 p-3 bg-red-100 border border-red-200 rounded-xl text-sm font-bold text-red-600"
            >
              {error}
            </motion.div>
          )}
        </Card>
      </motion.div>
    </div>
  );
}

function WelcomeStep({ displayName, onNext }: { displayName: string; onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-lav-100 to-mint-100 flex items-center justify-center"
      >
        <Sparkles className="h-10 w-10 text-lav-500" />
      </motion.div>
      <h1 className="text-3xl font-extrabold text-ink-800 mb-3">
        Welcome to Javoodle, {displayName}! 🎉
      </h1>
      <p className="text-lg font-semibold text-ink-500 mb-8">
        Let&apos;s personalize your learning journey. Choose what you want to learn and we&apos;ll create a customized path just for you.
      </p>
      <Button onClick={onNext} size="lg" className="w-full">
        Let&apos;s Get Started <ChevronRight className="ml-2 h-5 w-5" />
      </Button>
    </motion.div>
  );
}

function TechnologyStep({
  selected,
  onSelect,
  onNext,
  onBack,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const categories: TechnologyCategory[] = ["web", "programming", "database", "devtools", "advanced"];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-extrabold text-ink-800 mb-2">What do you want to learn?</h2>
      <p className="text-sm font-semibold text-ink-400 mb-6">Select your primary learning technology</p>

      <div className="space-y-6 max-h-96 overflow-y-auto pr-2 mb-6">
        {categories.map((category) => {
          const categoryTechs = TECHNOLOGIES.filter((t) => t.category === category);
          if (categoryTechs.length === 0) return null;

          return (
            <div key={category}>
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-ink-400 mb-3">
                {CATEGORY_LABELS[category]}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {categoryTechs.map((tech) => (
                  <button
                    key={tech.id}
                    onClick={() => onSelect(tech.id)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left ${
                      selected === tech.id
                        ? "border-lav-500 bg-lav-50"
                        : "border-cream-200 bg-white hover:border-lav-300"
                    }`}
                  >
                    <div className="text-2xl mb-2">{tech.icon}</div>
                    <div className="text-sm font-extrabold text-ink-800">{tech.displayName}</div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ChevronLeft className="mr-2 h-5 w-5" /> Back
        </Button>
        <Button onClick={onNext} className="flex-1">
          Continue <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  );
}

function ExperienceStep({
  selected,
  onSelect,
  onNext,
  onBack,
}: {
  selected: ExperienceLevel | null;
  onSelect: (level: ExperienceLevel) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const levels: ExperienceLevel[] = ["complete_beginner", "beginner", "intermediate", "advanced"];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-extrabold text-ink-800 mb-2">What&apos;s your experience level?</h2>
      <p className="text-sm font-semibold text-ink-400 mb-6">This helps us tailor the content to your needs</p>

      <div className="space-y-3 mb-6">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => onSelect(level)}
            className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center gap-4 ${
              selected === level
                ? "border-lav-500 bg-lav-50"
                : "border-cream-200 bg-white hover:border-lav-300"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selected === level ? "border-lav-500 bg-lav-500" : "border-cream-300"
              }`}
            >
              {selected === level && <Check className="h-4 w-4 text-white" />}
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-ink-800">{EXPERIENCE_LEVEL_LABELS[level]}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ChevronLeft className="mr-2 h-5 w-5" /> Back
        </Button>
        <Button onClick={onNext} className="flex-1">
          Continue <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  );
}

function ObjectiveStep({
  selected,
  onSelect,
  onNext,
  onBack,
  isSubmitting,
}: {
  selected: LearningObjective | null;
  onSelect: (objective: LearningObjective) => void;
  onNext: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}) {
  const objectives: LearningObjective[] = [
    "academic_learning",
    "career_preparation",
    "interview_preparation",
    "project_development",
    "personal_interest",
  ];

  const objectiveIcons: Record<LearningObjective, React.ElementType> = {
    academic_learning: GraduationCap,
    career_preparation: Briefcase,
    interview_preparation: BookOpen,
    project_development: Code,
    personal_interest: Heart,
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-extrabold text-ink-800 mb-2">What&apos;s your learning goal?</h2>
      <p className="text-sm font-semibold text-ink-400 mb-6">This helps us recommend the right content for you</p>

      <div className="space-y-3 mb-6">
        {objectives.map((objective) => {
          const Icon = objectiveIcons[objective];
          return (
            <button
              key={objective}
              onClick={() => onSelect(objective)}
              disabled={isSubmitting}
              className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center gap-4 ${
                selected === objective
                  ? "border-lav-500 bg-lav-50"
                  : "border-cream-200 bg-white hover:border-lav-300"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  selected === objective ? "bg-lav-100 text-lav-500" : "bg-cream-100 text-ink-400"
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="font-extrabold text-ink-800">{LEARNING_OBJECTIVE_LABELS[objective]}</div>
              </div>
              {selected === objective && <Check className="h-5 w-5 text-lav-500" />}
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting} className="flex-1">
          <ChevronLeft className="mr-2 h-5 w-5" /> Back
        </Button>
        <Button onClick={onNext} disabled={isSubmitting || !selected} className="flex-1">
          {isSubmitting ? "Setting up..." : "Complete Setup"} <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  );
}

function CompleteStep() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-lav-100 to-mint-100 flex items-center justify-center"
      >
        <Check className="h-12 w-12 text-lav-500" />
      </motion.div>
      <h1 className="text-3xl font-extrabold text-ink-800 mb-3">You&apos;re all set! 🚀</h1>
      <p className="text-lg font-semibold text-ink-500 mb-8">
        Your personalized learning journey is ready.
      </p>
      <a
        href="/dashboard"
        className="inline-flex items-center gap-2 rounded-full bg-lav-400 px-8 py-4 text-lg font-extrabold text-white shadow-[0_6px_0_var(--color-lav-600)] transition-all hover:bg-lav-300 hover:shadow-[0_6px_0_var(--color-lav-500),0_0_24px_-6px_rgba(168,85,247,0.55)] active:translate-y-1 active:shadow-none"
      >
        Go to Dashboard <ChevronRight className="h-5 w-5" />
      </a>
    </motion.div>
  );
}
