import { useEffect, useState } from "react";
import { Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router-dom";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import SortSheet from "@/components/SortForm/SortSheet";
import SearchText from "@/components/Search/SearchText";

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
  const { customLocation } = useGlobalLocation();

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

  // ✅ Fetch nearby shops
  const {
    data: nearbyShops,
    isLoading,
    error,
  } = useQuery({
    enabled: !!(activeLocation && activeLocation.lat && activeLocation.lng),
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

  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: errorCategories,
  } = useQuery({
    queryKey: ["categories-shop"],
    queryFn: () => getCategoriesShop("shop"),
  });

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
        <div className="flex gap-3">
          <SearchText
            query={searchQuery}
            setQuery={setSearchQuery}
            placeholder="Search Shops"
          />

          {/* Bottom Filter Sheet */}
          {!isLoadingCategories && (
            <SheetWrapper
              key={filterSheetKey}
              trigger={
                <div className="w-full p-3 rounded-xl bg-gray-100">
                  <Filter className="text-gray-600" />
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
          )}
        </div>
      </Header>

      <section
        className={`${
          nearbyShops?.length > 0 ? "h-fit" : "h-full"
        } flex flex-col gap-5 w-full  px-5 pt-5 pb-25`}
      >
        {/* Shop List */}
        <ItemList
          data={nearbyShops ?? []}
          name="Shop"
          isLoading={isLoading}
          EmptyMessage="No shop available"
        />
      </section>

      <MobileNavbar />
    </>
  );
};

export default Shops;
