import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("shop");

export default function ShopPage() {
  return <CategoryPage slug="shop" />;
}
