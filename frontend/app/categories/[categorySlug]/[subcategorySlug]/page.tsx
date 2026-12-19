import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProviderSearch from "@/components/provider/ProviderSearch";

export default async function SubcategoryPage({
  params,
}: PageProps<"/categories/[categorySlug]/[subcategorySlug]">) {
  const { categorySlug, subcategorySlug } = await params;

  return (
    <>
      <Link
        href={`/categories/${categorySlug}`}
        className="inline-flex items-center gap-2 text-sm text-primary capitalize hover:underline"
      >
        <ArrowLeft className="size-4" /> {categorySlug.replaceAll("-", " ")}
      </Link>
      <h1 className="mt-5 mb-6 text-3xl font-bold tracking-tight capitalize">
        {subcategorySlug.replaceAll("-", " ")} providers
      </h1>
      <ProviderSearch slug={subcategorySlug} />
    </>
  );
}
