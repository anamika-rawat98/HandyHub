import Link from "next/link";
import { ArrowRight, Car, House, Leaf, Snowflake, Sparkles, Truck } from "lucide-react";
import { Card, CardDescription } from "@/components/ui/card";
import { GET_CATEGORIES } from "@/graphql/queries/category";
import { getClient } from "@/lib/apollo/serverClient";

export const dynamic = "force-static";

const categoryIcons: Record<string, typeof House> = {
  house: House,
  leaf: Leaf,
  snowflake: Snowflake,
  sparkles: Sparkles,
  car: Car,
  truck: Truck,
};

export default async function Home() {
  const { data } = await getClient().query({
    query: GET_CATEGORIES,
  });
  if (!data) {
    throw new Error("Failed to retrieve categories!");
  }

  return (
    <>
      <section className="rounded-2xl bg-[#e5f4ed] px-6 py-9 sm:p-12 md:bg-[url('/neighborhood.svg')] md:bg-size-[42%_auto] md:bg-bottom-right md:bg-no-repeat">
        <h1 className="text-3xl font-bold tracking-tight lg:text-5xl">
          Welcome to HandyHub
        </h1>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground md:max-w-[52%] lg:text-lg">
          Find help for your home. Choose a service to compare local providers and prices.
        </p>
      </section>

      <section id="categories" className="mt-10 scroll-mt-6">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">Browse by category</h2>
        {!data.categories.length && (
          <p className="text-muted-foreground">No categories are available yet.</p>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.categories.map((category) => {
            const Icon = categoryIcons[category.icon ?? ""] ?? House;
            return (
              <Link key={category._id} href={`/categories/${category.slug}`} className="rounded-xl">
                <Card className="h-full gap-2 p-6 hover:ring-primary">
                  <div className="mb-2 flex items-center justify-between text-primary">
                    <Icon className="size-11 rounded-xl bg-emerald-50 p-2.5" />
                    <ArrowRight className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  {category.description && (
                    <CardDescription>{category.description}</CardDescription>
                  )}
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
