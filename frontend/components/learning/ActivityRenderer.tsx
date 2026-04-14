import React from "react";
import type { ActivityStep, Lesson } from "../../data/courseData";
import { IntroActivity } from "./activities/IntroActivity";
import { TraceActivity } from "./activities/TraceActivity";
import { ListenActivity } from "./activities/ListenActivity";
import { MatchActivity } from "./activities/MatchActivity";
import { SpeakActivity } from "./activities/SpeakActivity";
import { QuizActivity } from "./activities/QuizActivity";
import { SentenceActivity } from "./activities/SentenceActivity";
import { SyllableActivity } from "./activities/SyllableActivity";

const LABELS: Record<ActivityStep["type"], string> = {
  intro: "Introduction",
  trace: "Trace the letter",
  listen: "Listen & identify",
  match: "Match sounds",
  speak: "Speaking practice",
  quiz: "Quick quiz",
  sentence: "Build a sentence",
  syllable: "Build syllables",
};

export function activityTitle(type: ActivityStep["type"]): string {
  return LABELS[type] ?? "Practice";
}

export function ActivityRenderer({
  lesson,
  activity,
  onComplete,
}: {
  lesson: Lesson;
  activity: ActivityStep;
  onComplete: () => void;
}) {
  switch (activity.type) {
    case "intro":
      return <IntroActivity lesson={lesson} onDone={onComplete} />;
    case "trace":
      return <TraceActivity lesson={lesson} onDone={onComplete} />;
    case "listen":
      return <ListenActivity lesson={lesson} onDone={onComplete} />;
    case "match":
      return <MatchActivity lesson={lesson} onDone={onComplete} />;
    case "speak":
      return <SpeakActivity lesson={lesson} onDone={onComplete} />;
    case "quiz":
      return <QuizActivity lesson={lesson} onDone={onComplete} />;
    case "sentence":
      return <SentenceActivity lesson={lesson} onDone={onComplete} />;
    case "syllable":
      return <SyllableActivity lesson={lesson} onDone={onComplete} />;
    default:
      return (
        <p style={{ textAlign: "center", color: "var(--text-muted)" }}>
          Unknown activity type.
          <button type="button" onClick={onComplete} style={{ display: "block", margin: "16px auto" }}>
            Skip
          </button>
        </p>
      );
  }
}
