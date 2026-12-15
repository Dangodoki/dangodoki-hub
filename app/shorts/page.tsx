import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("shorts");

export default function ShortsPage() {
  return <CategoryPage slug="shorts" />;
}
