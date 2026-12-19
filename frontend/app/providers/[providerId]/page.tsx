import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { Mail, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { ProviderAvatar, ServicePrice } from "@/components/provider/ProviderDetails";
import { Card, CardDescription } from "@/components/ui/card";
import { GET_PROVIDER } from "@/graphql/queries/provider";
import { getClient } from "@/lib/apollo/serverClient";

export const dynamic = "force-dynamic";

export default async function ProviderPage({
  params,
}: PageProps<"/providers/[providerId]">) {
  const { providerId } = await params;
  if (!/^[a-f0-9]{24}$/i.test(providerId)) notFound();

  const { data, error } = await getClient().query({
    query: GET_PROVIDER,
    variables: { providerId },
    errorPolicy: "all",
  });

  if (error) {
    const missing = CombinedGraphQLErrors.is(error) && error.errors.some(
      (issue) => issue.path?.[0] === "provider" && issue.extensions?.code === "NOT_FOUND",
    );
    if (missing) notFound();
    throw error;
  }
  if (!data?.provider) notFound();

  const { provider, subcategories } = data;
  const serviceNames = new Map(subcategories.map(({ _id, name }) => [_id, name]));

  return (
    <div className="space-y-8">
      <Card className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <ProviderAvatar provider={provider} />
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {provider.name}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-primary">
                <MapPin className="size-4 shrink-0" />
                {provider.city}, {provider.province}
              </p>
            </div>
          </div>
          <p className="text-base leading-relaxed">{provider.description}</p>
          <p>
            <strong>Service areas</strong>{" "}
            {provider.serviceAreas.join(", ") || "Not listed"}
          </p>
        </div>
        <section className="space-y-3 border-t pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <h2 className="text-lg font-semibold">Contact</h2>
          <p className="flex items-center gap-2 wrap-anywhere">
            <Mail className="size-4 shrink-0 text-primary" /> {provider.email}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-primary" /> {provider.phone}
          </p>
        </section>
      </Card>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Services and pricing</h2>
        {!provider.services.length && <p>No services listed.</p>}
        {provider.services.map((service) => (
          <Card
            key={service.subcategoryId}
            className="gap-4 p-5 sm:p-6 md:flex-row md:items-center md:justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                {serviceNames.get(service.subcategoryId) ?? "Service"}
              </h3>
              <CardDescription className="first-letter:uppercase">
                {service.specializations.join(", ")}
              </CardDescription>
              <p>
                <strong>Task sizes</strong>{" "}
                {service.supportedTaskSizes?.join(", ") || "Not specified"}
              </p>
            </div>
            <div className="shrink-0 border-t pt-4 md:border-t-0 md:pt-0 md:text-right">
              <ServicePrice service={service} />
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
