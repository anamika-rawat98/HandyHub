"use client";

import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { MapPin } from "lucide-react";
import Link from "next/link";
import { ProviderAvatar, ServicePrice } from "./ProviderDetails";
import { Card, CardDescription } from "@/components/ui/card";
import { ProviderSearchFilters } from "@/types/provider";
import { GET_PROVIDERS } from "@/graphql/queries/provider";
import ProviderFilters from "./ProviderFilters";

export default function ProviderSearch({ slug }: { slug: string }) {
  const [providerSearchFilters, setProviderSearchFilters] =
    useState<ProviderSearchFilters>({
      subcategorySlug: slug,
    });

  const { data, loading, error } = useQuery(GET_PROVIDERS, {
    variables: { filters: providerSearchFilters },
  });

  const providers = loading || error ? [] : data?.providers ?? [];

  return (
    <div className="space-y-4">
      <ProviderFilters
        slug={slug}
        searchFilters={providerSearchFilters}
        setSearchFilters={setProviderSearchFilters}
      />
      {loading ? (
        <p role="status" className="text-muted-foreground">Loading providers…</p>
      ) : error ? (
        <p role="alert">We couldn’t load providers for this service.</p>
      ) : (
        <p role="status" className="text-sm text-muted-foreground">
          {providers.length
            ? `${providers.length} ${providers.length === 1 ? "provider" : "providers"} found`
            : "No providers match your filters."}
        </p>
      )}
      {providers.map((provider) => (
        <Link
          key={provider._id}
          href={`/providers/${provider._id}`}
          className="block rounded-xl focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Card className="grid grid-cols-[auto_1fr] items-start gap-4 p-5 hover:ring-primary md:grid-cols-[auto_1fr_auto] md:gap-6 md:p-6">
            <ProviderAvatar provider={provider} />

            <div className="min-w-0 space-y-2">
              <h2 className="text-lg font-semibold">{provider.name}</h2>
              <p className="flex items-center gap-1.5 text-primary">
                <MapPin className="size-4 shrink-0" />
                {provider.city}, {provider.province}
              </p>
              <CardDescription className="leading-relaxed">
                {provider.description}
              </CardDescription>
            </div>

            <div className="col-span-full space-y-2 border-t pt-4 md:col-span-1 md:self-center md:border-t-0 md:border-l md:pt-0 md:pl-6 md:text-right">
              {provider.services.map((service) => (
                <ServicePrice key={service.subcategoryId} service={service} />
              ))}
              {!provider.services.length && <p>Pricing unavailable</p>}
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
