import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("music");

export default function MusicPage() {
  return <CategoryPage slug="music" />;
}
