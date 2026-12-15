import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("cosplay");

export default function CosplayPage() {
  return <CategoryPage slug="cosplay" />;
}
