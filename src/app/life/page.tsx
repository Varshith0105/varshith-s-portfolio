import type { Metadata } from "next";
import { LifeLibrary } from "@/components/life/LifeLibrary";

export const metadata: Metadata = {
  title: "Life",
  description:
    "Chess, coffee, solo bike rides, nature, and personal reflections outside engineering by Varshith Julakanti.",
};

export default function LifePage() {
  return <LifeLibrary />;
}
