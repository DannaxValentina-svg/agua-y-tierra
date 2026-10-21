import { StoryMap } from "@/components/storymap/StoryMap";
import { getStorymapContent } from "@/lib/storymap/content";

export default function Home() {
  return <StoryMap content={getStorymapContent()} />;
}
