import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("manga");

export default function MangaPage() {
  return <CategoryPage slug="manga" />;
}
