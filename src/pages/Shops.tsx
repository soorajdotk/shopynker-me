import { useEffect, useState } from "react";
import { Filter, LayoutGrid, List } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router-dom";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import SortSheet from "@/components/SortForm/SortSheet";
import SearchText from "@/components/Search/SearchText";
import { Spinner } from "@/components/ui/spinner";

import {
  getCategoriesShop,
  getNearByShops,
} from "@/services/public/public_api";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";
import Header from "@/components/Navbar/Header";

type LocationState = number | null;

const Shops = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null);
  const [filterSheetKey, setFilterSheetKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showSpinner, setShowSpinner] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const { customLocation, isLocating } = useGlobalLocation();

  const locationState = useLocation();
  const data = locationState.state as LocationState | undefined;

  // ✅ Initialize from URL
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    const distanceFromUrl = searchParams.get("distance");
    const searchFromUrl = searchParams.get("search");

    setSelectedCategoryId(
      data ? data : categoryFromUrl ? parseInt(categoryFromUrl) : null
    );
    setSelectedDistance(distanceFromUrl ? parseInt(distanceFromUrl) : null);
    setSearchQuery(searchFromUrl || "");
  }, [searchParams, data]);

  // ✅ Sync URL when filters change
  useEffect(() => {
    const params: Record<string, string> = {};
    if (selectedCategoryId) params.category = String(selectedCategoryId);
    if (selectedDistance) params.distance = String(selectedDistance);
    if (searchQuery) params.search = searchQuery;
    setSearchParams(params);
  }, [selectedCategoryId, selectedDistance, searchQuery, setSearchParams]);

  // ✅ Active location (manual or GPS)
  const activeLocation = customLocation;
  const hasLocation = !!activeLocation?.lat && !!activeLocation?.lng;

  // ✅ Fetch nearby shops
  const {
    data: nearbyShops = [],
    isLoading,
    isFetching,
    error,
  } = useQuery({
    enabled: hasLocation,
    queryKey: [
      "nearby-shop",
      selectedCategoryId,
      selectedDistance,
      searchQuery,
      activeLocation?.lat,
      activeLocation?.lng,
    ],
    queryFn: () =>
      getNearByShops({
        lat: activeLocation?.lat as number,
        lng: activeLocation?.lng as number,
        distance: selectedDistance ? selectedDistance * 1000 : 1000000,
        categoryId: selectedCategoryId || undefined,
        search: searchQuery,
      }),
  });

  // ────────────────────────────────────────────────
  // Delayed spinner: only show if loading takes > 300ms
  // If data loads quickly, no spinner appears at all
  // ────────────────────────────────────────────────
  useEffect(() => {
    const actuallyLoading = isLocating || (!hasLocation) || ((isLoading || isFetching) && nearbyShops.length === 0);

    if (actuallyLoading) {
      const delayTimer = setTimeout(() => {
        setShowSpinner(true);
      }, 300);

      return () => clearTimeout(delayTimer);
    } else {
      setShowSpinner(false);
    }
  }, [isLocating, hasLocation, isLoading, isFetching, nearbyShops.length]);

  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: errorCategories,
  } = useQuery({
    queryKey: ["categories-shop"],
    queryFn: () => getCategoriesShop("shop"),
  });

  // Background / inline spinner when we already have data (refetch)
  const showInlineSpinner = isFetching && nearbyShops.length > 0;

  if (error) return <p>Error: {error.message}</p>;
  if (errorCategories) return <p>Error: {errorCategories.message}</p>;

  // ✅ Filter handler
  const handleFilter = (selections: Record<string, number>) => {
    const selectedCategory = selections["Filter by Category"];
    const selectedDistanceValue = selections["Filter by Distance"];

    if (selectedCategory) setSelectedCategoryId(selectedCategory);
    if (selectedDistanceValue) {
      setSelectedDistance(
        selectedDistanceValue === 1
          ? 1
          : selectedDistanceValue === 2
            ? 2
            : selectedDistanceValue === 3
              ? 5
              : 10
      );
    }

    setFilterSheetKey((prev) => prev + 1);
  };

  // ✅ Clear filters
  const clearFilters = () => {
    setSelectedCategoryId(null);
    setSelectedDistance(null);
    setSearchQuery("");
    setSearchParams({});
    setFilterSheetKey((prev) => prev + 1);
  };

  return (
    <>
      <Header>
        <div className="flex gap-2 w-full items-center">

          {/* Search bar with filter icon inside */}
          <div className="flex-1 min-w-0 relative">
            <SearchText
              query={searchQuery}
              setQuery={setSearchQuery}
              placeholder="Search Shops"
            />
            {!isLoadingCategories && (
              <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
                <SheetWrapper
                  key={filterSheetKey}
                  trigger={
                    <div className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer">
                      <Filter className="text-gray-400 size-4" />
                    </div>
                  }
                  title="Filter"
                  description="Filter shops by category or distance"
                  side="bottom"
                >
                  <SortSheet
                    sections={[
                      {
                        title: "Filter by Category",
                        options: categories || [],
                      },
                      {
                        title: "Filter by Distance",
                        options: [
                          {
                            id: 1,
                            name: "< 1 km",
                            type: "distance",
                            subCategories: [],
                          },
                          {
                            id: 2,
                            name: "< 2 km",
                            type: "distance",
                            subCategories: [],
                          },
                          {
                            id: 3,
                            name: "< 5 km",
                            type: "distance",
                            subCategories: [],
                          },
                          {
                            id: 4,
                            name: "< 10 km",
                            type: "distance",
                            subCategories: [],
                          },
                        ],
                      },
                    ]}
                    initialSelections={{
                      ...(selectedCategoryId
                        ? { "Filter by Category": selectedCategoryId }
                        : {}),
                      ...(selectedDistance
                        ? { "Filter by Distance": selectedDistance }
                        : {}),
                    }}
                    onSort={handleFilter}
                    onClear={clearFilters}
                  />
                </SheetWrapper>
              </div>
            )}
          </div>

          {/* Grid/List toggle on the right */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl h-[44px] items-center shrink-0">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-[var(--color-primary)]" : "text-gray-500 hover:text-gray-700"}`}
            >
              <List className="size-5" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "bg-white shadow-sm text-[var(--color-primary)]" : "text-gray-500 hover:text-gray-700"}`}
            >
              <LayoutGrid className="size-5" />
            </button>
          </div>

        </div>
      </Header>

      <section className="relative flex flex-col gap-5 w-full min-h-screen px-5 pt-5 pb-32 bg-[var(--color-secondary)]">
        {showSpinner ? (
          <div className="flex items-center justify-center h-[60vh] mt-20">
            <div className="flex flex-col items-center gap-4">
              <Spinner className="size-12 text-[var(--color-primary)] animate-spin" />
              <p className="text-gray-600 text-sm">
                {isLocating || !hasLocation ? "Getting your location..." : "Loading nearby shops..."}
              </p>
            </div>
          </div>
        ) : (
          <>
            <ItemList
              data={nearbyShops}
              name="Shop"
              viewMode={viewMode}
              isLoading={showInlineSpinner}
              EmptyMessage={
                hasLocation
                  ? "No shop available"
                  : "Select a location to see nearby shops"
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

export default Shops;