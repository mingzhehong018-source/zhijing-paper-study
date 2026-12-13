import InkStudio from "@/components/ink/ink-studio";
import { findKnowledge } from "@/lib/ink/content";
import { loadDeepLesson } from "@/lib/ink/lesson-loader";
import { practiceLinkFor } from "@/lib/ink/mth113-exam";

export default async function Study({ searchParams }: {
  searchParams: Promise<{ concept?: string; route?: string }>;
}) {
  const { concept, route } = await searchParams;
  const selected = findKnowledge(concept ?? "course").id;
  const lesson = await loadDeepLesson(selected);

  return (
    <InkStudio
      initialView="study"
      initialConcept={selected}
      initialLanding={!concept}
      initialRoute={route === "1"}
      studyLesson={lesson}
      practiceHref={selected.startsWith("stats-") && lesson ? practiceLinkFor(selected) : undefined}
    />
  );
}
