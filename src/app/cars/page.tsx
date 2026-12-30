import { Suspense } from "react";
import { FilterX } from "lucide-react";

import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import { CarCatalogSkeleton } from "@/components/skeletons/car-catalog-skeleton";
import { SearchFormSkeleton } from "@/components/skeletons/search-form-skeleton";
import { fetchCars, fetchLocations } from "@/lib/db/queries";
import { SearchParams } from "@/lib/enums";
import { slugify } from "@/lib/utils";
import { CarCard } from "./car-card";
import { Filters } from "./filters";

type CarsPageProps = {
  searchParams: {
    [SearchParams.MIN_PRICE]?: string;
    [SearchParams.MAX_PRICE]?: string;
    [SearchParams.BODY_STYLE]?: string[];
    [SearchParams.ENGINE_TYPE]?: string[];
    [SearchParams.TRANSMISSION]?: string[];
    [SearchParams.MIN_SEATS]?: string;
  };
};

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const [cars, locations] = await Promise.all([fetchCars(), fetchLocations()]);

  const carPrices = cars.map(
    (car) => car.discounted_price_per_day || car.retail_price_per_day
  );

  let filteredCars = cars;

  const {
    [SearchParams.MIN_PRICE]: minPrice,
    [SearchParams.MAX_PRICE]: maxPrice,
    [SearchParams.BODY_STYLE]: bodyStyles,
    [SearchParams.ENGINE_TYPE]: engineTypes,
    [SearchParams.TRANSMISSION]: transmissions,
    [SearchParams.MIN_SEATS]: minSeats,
  } = searchParams;

  if (minPrice) {
    filteredCars = filteredCars.filter((car) => {
      const currentPrice =
        car.discounted_price_per_day || car.retail_price_per_day;
      return currentPrice >= +minPrice;
    });
  }
  if (maxPrice) {
    filteredCars = filteredCars.filter((car) => {
      const currentPrice =
        car.discounted_price_per_day || car.retail_price_per_day;
      return currentPrice <= +maxPrice;
    });
  }
  if (bodyStyles) {
    filteredCars = filteredCars.filter(({ body_style }) =>
      bodyStyles.includes(slugify(body_style))
    );
  }
  if (engineTypes) {
    filteredCars = filteredCars.filter(({ engine_type }) =>
      engineTypes.includes(slugify(engine_type))
    );
  }
  if (transmissions) {
    filteredCars = filteredCars.filter(({ transmission }) =>
      transmissions.includes(slugify(transmission))
    );
  }
  if (minSeats) {
    filteredCars = filteredCars.filter(({ seats }) => seats >= +minSeats);
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 lg:py-10">
      <section className="relative isolate overflow-hidden rounded-2xl bg-[#193e36] text-white">
        <div className="grid min-h-[220px] md:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Urban Wheels · Kuching</p>
            <h1 className="font-heading text-3xl leading-tight sm:text-4xl">Find your next ride.</h1>
            <p className="max-w-md text-sm leading-relaxed text-white/85 sm:text-base">Explore vehicle types for city trips, family outings and longer journeys around Sarawak.</p>
            <Link href="/ride-booking.html" className="mt-2 w-fit rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#193e36] hover:bg-emerald-50">Plan a ride</Link>
          </div>
          <div className="relative min-h-[160px] overflow-hidden md:min-h-0">
            <img src="/images/fleet/kuching-waterfront-landmarks.webp" alt="Darul Hana Bridge and the Sarawak State Legislative Assembly across the Sarawak River in Kuching" className="h-full w-full object-cover object-top" />
            <p className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-1 text-[10px] leading-tight text-white">
              Photo: <a href="https://commons.wikimedia.org/wiki/File:New_Sarawak_State_Legislative_Assembly_Building_from_Darul_Hana_Bridge,_Kuching,_Sarawak.jpg" className="underline">Fabio Achilli</a> · <a href="https://creativecommons.org/licenses/by/2.0/" className="underline">CC BY 2.0</a> · cropped
            </p>
          </div>
        </div>
      </section>
      <section className="mt-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl">Explore the fleet</h2>
            <p className="text-muted-foreground mt-1 text-sm">{filteredCars.length} sample vehicle{filteredCars.length === 1 ? "" : "s"} · Illustrative images and pricing for this demo.</p>
          </div>
          <Filters initialMinPrice={Math.min(...carPrices)} initialMaxPrice={Math.max(...carPrices)} />
        </div>
        <div className="mb-6 hidden justify-center overflow-visible lg:flex">
          <Suspense fallback={<SearchFormSkeleton compact />}>
            <SearchForm locations={locations} compact />
          </Suspense>
        </div>
        <Suspense fallback={<CarCatalogSkeleton />}>
          {filteredCars.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCars.map(({ id, slug }, index) => <CarCard key={id} index={index} slug={slug} />)}
            </div>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed px-5 text-center">
              <FilterX size={44} />
              <h2 className="text-xl font-semibold">No exact matches</h2>
              <p className="text-muted-foreground text-sm">Try changing or removing some of your filters.</p>
              <Link href="/cars" className="underline">Clear filters</Link>
            </div>
          )}
        </Suspense>
      </section>
    </main>
  );
}
