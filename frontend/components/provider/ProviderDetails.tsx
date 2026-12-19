import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Provider, ProviderService } from "@/types/provider";

const priceLabels = {
  hourly: "per hour",
  fixed: "fixed price",
  per_visit: "per visit",
};

const priceFormat = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  minimumFractionDigits: 0,
});

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const lastInitial = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (parts[0].charAt(0) + lastInitial).toUpperCase();
}

export function ProviderAvatar({ provider }: { provider: Provider }) {
  return (
    <Avatar className="size-12 md:size-16">
      {provider.profileImage && (
        <AvatarImage src={provider.profileImage} alt={provider.name} />
      )}
      <AvatarFallback className="bg-emerald-50 font-semibold text-primary md:text-lg">
        {getInitials(provider.name)}
      </AvatarFallback>
    </Avatar>
  );
}

export function ServicePrice({ service }: { service: ProviderService }) {
  return (
    <p className="text-muted-foreground">
      <strong className="text-xl text-primary">
        {priceFormat.format(service.price)}
      </strong>{" "}
      CAD <span className="md:block">{priceLabels[service.pricingType]}</span>
    </p>
  );
}
