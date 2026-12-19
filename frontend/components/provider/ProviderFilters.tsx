import { useId, type Dispatch, type SetStateAction } from "react";
import { useQuery } from "@apollo/client/react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { GET_PROVIDERS } from "@/graphql/queries/provider";
import type {
  PricingType,
  ProviderSearchFilters,
  TaskSize,
} from "@/types/provider";
import { Slider } from "@/components/ui/slider";

type Option<T> = { value: T; label: string };

const taskSizes: Option<TaskSize>[] = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

const pricingTypes: Option<PricingType>[] = [
  { value: "hourly", label: "Hourly" },
  { value: "fixed", label: "Fixed" },
  { value: "per_visit", label: "Per Visit" },
];

function FilterSelect<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option<T>[];
  value?: T | null;
  onChange: (value: T | undefined) => void;
}) {
  const id = useId();
  const items = [{ value: null, label: "Any" }, ...options];

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block font-medium">
        {label}
      </label>
      <Select<T>
        items={items}
        value={value ?? null}
        onValueChange={(next) => onChange(next ?? undefined)}
      >
        <SelectTrigger id={id} className="w-full data-[size=default]:h-10">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((option) => (
            <SelectItem key={option.value ?? "any"} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default function ProviderFilters({
  slug,
  searchFilters,
  setSearchFilters,
}: {
  slug: string;
  searchFilters: ProviderSearchFilters;
  setSearchFilters: Dispatch<SetStateAction<ProviderSearchFilters>>;
}) {
  // Keep location choices available even when the filtered list is empty.
  const { data, error } = useQuery(GET_PROVIDERS, {
    variables: { filters: { subcategorySlug: slug } },
  });
  const [sliderPrice, setSliderPrice] = useState<number | null>(null);
  const providers = data?.providers ?? [];
  const provinces = [
    ...new Set(providers.map((provider) => provider.province)),
  ].sort();
  const cities = [
    ...new Set(
      providers
        .filter((provider) => provider.province === searchFilters.province)
        .flatMap((provider) => [provider.city, ...provider.serviceAreas]),
    ),
  ].sort();

  function updateFilters(changes: Partial<ProviderSearchFilters>) {
    setSearchFilters((prev) => ({ ...prev, ...changes }));
  }

  const maxPrice = () => {
    const maxPriceArray = providers.flatMap((item) => {
      return item.services.map((item) => {
        return item.price;
      });
    });
    return Math.max(0, ...maxPriceArray);
  };
  const selectedPrice = sliderPrice ?? searchFilters.maxPrice ?? maxPrice();

  return (
    <Card className="gap-5 p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <SlidersHorizontal className="size-5 text-primary" /> Filters
        </h2>
        <Button
          variant="link"
          className="px-0"
          onClick={() => setSearchFilters({ subcategorySlug: slug })}
        >
          Reset filters
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <FilterSelect
          label="Province"
          options={provinces.map((province) => ({
            value: province,
            label: province,
          }))}
          value={searchFilters.province}
          onChange={(province) =>
            updateFilters({ province, cities: undefined })
          }
        />
        <FilterSelect
          label="Task Size"
          options={taskSizes}
          value={searchFilters.taskSize}
          onChange={(taskSize) => updateFilters({ taskSize })}
        />
        <FilterSelect
          label="Pricing Type"
          options={pricingTypes}
          value={searchFilters.pricingType}
          onChange={(pricingType) => updateFilters({ pricingType })}
        />
      </div>
      <div className="space-y-4 rounded-xl border bg-muted/30 p-4">
        <div className="flex items-center justify-between">
          <span className="font-medium">Maximum Price</span>

          <span
            className="rounded-full bg-primary/10 px-3 py-1
                     font-semibold text-primary"
          >
            Up to ${selectedPrice}
          </span>
        </div>
        <Slider
          className="**:data-[slot=slider-track]:h-2
           **:data-[slot=slider-thumb]:size-5"
          min={0}
          max={maxPrice()}
          step={1}
          value={[selectedPrice]}
          onValueChange={(value) => {
            const price = Array.isArray(value) ? value[0] : value;
            setSliderPrice(price ?? null);
          }}
          onValueCommitted={(value) => {
            const price = Array.isArray(value) ? value[0] : value;
            updateFilters({ maxPrice: price ?? null });
            setSliderPrice(null);
          }}
        ></Slider>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>$0</span>
          <span>${maxPrice()}</span>
        </div>
      </div>
      {error && <p role="alert">We couldn’t load location options.</p>}
      {searchFilters.province && (
        <div className="space-y-3 border-t pt-4">
          <p className="font-medium">Cities</p>
          <ToggleGroup
            multiple
            aria-label="Cities"
            variant="outline"
            className="w-full flex-wrap gap-2"
            value={searchFilters.cities ?? []}
            onValueChange={(cities) =>
              updateFilters({ cities: cities.length ? cities : undefined })
            }
          >
            {cities.map((city) => (
              <ToggleGroupItem
                key={city}
                value={city}
                className="rounded-full px-4 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
              >
                {city}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      )}
    </Card>
  );
}
