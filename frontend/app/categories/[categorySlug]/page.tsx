import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardDescription } from "@/components/ui/card";
import { GET_SUBCATEGORIES } from "@/graphql/queries/subcategory";
import { getClient } from "@/lib/apollo/serverClient";

export const dynamic = "force-static";
export const revalidate = 60;

export default async function CategoryPage({ params }: PageProps<"/categories/[categorySlug]">) {
  const { categorySlug } = await params;
  const { data } = await getClient().query({
    query: GET_SUBCATEGORIES,
    variables: { slug: categorySlug },
  });
  if (!data) {
    throw new Error("Failed to retrieve subcategories");
  }

  return (
    <>
      <Link href="/#categories" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
        <ArrowLeft className="size-4" /> All categories
      </Link>
      <h1 className="mt-5 text-3xl font-bold tracking-tight capitalize">
        {categorySlug.replaceAll("-", " ")}
      </h1>
      <p className="mt-2 mb-6 text-muted-foreground">
        {data.subcategoriesByCategory.length
          ? "Choose a service to see providers and pricing."
          : "No services are available in this category yet."}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.subcategoriesByCategory.map((service) => (
          <Link
            key={service._id}
            href={`/categories/${categorySlug}/${service.slug}`}
            className="rounded-xl"
          >
            <Card className="h-full justify-center gap-2 p-6 hover:ring-primary">
              <h2 className="flex items-center justify-between gap-3 text-lg font-semibold">
                {service.name}
                <ArrowRight className="size-5 shrink-0 text-primary" />
              </h2>
              {service.description && (
                <CardDescription>{service.description}</CardDescription>
              )}
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
