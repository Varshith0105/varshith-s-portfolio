import type { Metadata } from "next";
import { WritingList } from "@/components/writing/WritingList";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical articles, engineering notes, and reflections on AI, Generative AI, and Agentic Systems by Varshith Julakanti.",
};

export default function WritingPage() {
  return <WritingList />;
}
