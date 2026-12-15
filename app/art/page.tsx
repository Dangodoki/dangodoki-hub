import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("art");

export default function ArtPage() {
  return <CategoryPage slug="art" />;
}
