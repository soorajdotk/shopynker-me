import { useState, useEffect } from "react";
import { Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import SortSheet from "@/components/SortForm/SortSheet";
import SearchText from "@/components/Search/SearchText";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import Header from "@/components/Navbar/Header";

import { getNearByShopsProduct } from "@/services/public/public_api";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";
import { Spinner } from "@/components/ui/spinner";

const Product = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null);
  const [filterSheetKey, setFilterSheetKey] = useState(0);
  const [showSpinner, setShowSpinner] = useState(false);

  const { customLocation, isLocating } = useGlobalLocation();
  const activeLocation = customLocation;

  const hasLocation = !!activeLocation?.lat && !!activeLocation?.lng;

  const {
    data: products = [],
    isLoading,
    isFetching,
  } = useQuery({
    enabled: hasLocation, // only fetch when location exists
    queryKey: [
      "nearby-product",
      selectedDistance,
      searchQuery,
      activeLocation?.lat,
      activeLocation?.lng,
    ],
    queryFn: () =>
      getNearByShopsProduct({
        lat: activeLocation!.lat,
        lng: activeLocation!.lng,
        distance: selectedDistance ? selectedDistance * 1000 : 1000000,
        search: searchQuery,
      }),

  });

  // ────────────────────────────────────────────────
  // Delayed spinner: only show if loading takes > 300ms
  // If data loads quickly, no spinner appears at all
  // ────────────────────────────────────────────────
  useEffect(() => {
    const actuallyLoading = isLocating || (!hasLocation) || ((isLoading || isFetching) && products.length === 0);

    if (actuallyLoading) {
      // Delay showing spinner by 300ms
      const delayTimer = setTimeout(() => {
        setShowSpinner(true);
      }, 300);

      return () => clearTimeout(delayTimer);
    } else {
      // Hide spinner immediately when loading completes
      setShowSpinner(false);
    }
  }, [isLocating, hasLocation, isLoading, isFetching, products.length]);

  // Background / inline spinner when we already have data (refetch)
  const showInlineSpinner = isFetching && products.length > 0;

  const handleFilter = (selections: Record<string, number>) => {
    const dist = selections["Filter by Distance"];
    if (dist) {
      const km = dist === 1 ? 1 : dist === 2 ? 2 : dist === 3 ? 5 : 10;
      setSelectedDistance(km);
    } else {
      setSelectedDistance(null);
    }
    setFilterSheetKey((prev) => prev + 1);
  };

  const clearFilters = () => {
    setSelectedDistance(null);
    setSearchQuery("");
    setFilterSheetKey((prev) => prev + 1);
  };

  // ────────────────────────────────
  //          RENDER
  // ────────────────────────────────

  // Always render header + filters + bottom nav
  return (
    <>
      {/* Header with Search + Filter – always visible */}
      <Header>
        <div className="flex gap-3 items-center">
          <SearchText
            query={searchQuery}
            setQuery={setSearchQuery}
            placeholder="Search products or shops..."
            disabled={!hasLocation} // optional: prevent typing before location
          />

          <SheetWrapper
            key={filterSheetKey}
            trigger={
              <div
                className={`w-fit p-3 rounded-xl bg-gray-100 cursor-pointer transition-colors ${!hasLocation ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
                  }`}
              >
                <Filter className="text-gray-600" />
              </div>
            }
            title="Filter"
            description="Filter shops by distance"
            side="bottom"
            disabled={!hasLocation} // optional: prevent opening sheet
          >
            <SortSheet
              sections={[
                {
                  title: "Filter by Distance",
                  options: [
                    { id: 1, name: "< 1 km", type: "distance", subCategories: [] },
                    { id: 2, name: "< 2 km", type: "distance", subCategories: [] },
                    { id: 3, name: "< 5 km", type: "distance", subCategories: [] },
                    { id: 4, name: "< 10 km", type: "distance", subCategories: [] },
                  ],
                },
              ]}
              initialSelections={
                selectedDistance
                  ? {
                    "Filter by Distance":
                      selectedDistance === 1 ? 1 : selectedDistance === 2 ? 2 : selectedDistance === 5 ? 3 : 4,
                  }
                  : {}
              }
              onSort={handleFilter}
              onClear={clearFilters}
            />
          </SheetWrapper>
        </div>
      </Header>

      {/* Main content area */}
      <section className="relative flex flex-col gap-5 w-full min-h-screen px-5 pt-5 pb-40 bg-[var(--color-secondary)]">
        {showSpinner ? (
          <div className="flex items-center justify-center h-[60vh] mt-20">
            <div className="flex flex-col items-center gap-4">
              <Spinner className="size-12 text-[var(--color-primary)] animate-spin" />
              <p className="text-gray-600 text-sm">
                {isLocating || !hasLocation ? "Getting your location..." : "Loading nearby products..."}
              </p>
            </div>
          </div>
        ) : (
          <>
            <ItemList
              data={products}
              name="Product"
              isLoading={showInlineSpinner}
              EmptyMessage={
                hasLocation
                  ? "No products found in this area"
                  : "Select a location to see nearby products"
              }
            />

            {/* Subtle overlay when refreshing with existing data */}
            {showInlineSpinner && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/5 backdrop-blur-[1px] z-10 pointer-events-none">
                <Spinner className="size-8 text-[var(--color-primary)] opacity-80" />
              </div>
            )}
          </>
        )}
      </section>

      <MobileNavbar />
    </>
  );
};

export default Product;