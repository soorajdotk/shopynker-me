import { useEffect, useRef, useState } from "react";
import SortButton from "@/components/Button/SortButton";
import SelectLocation from "@/components/Location/SelectLocation";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import SearchHeader from "@/components/Navbar/SearchHeader";
import SortSheet from "@/components/SortForm/SortSheet";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import {
  getCategoriesShop,
  getNearByShops,
} from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import { ArrowDownWideNarrow, SlidersHorizontal } from "lucide-react";
import { useLocation } from "react-router-dom";
import SearchText from "@/components/Search/SearchText";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";

type LocationState = number | null;

const Shops = () => {
  // store selected category and distance for filtering
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null);

  // keys to remount sheets to close them after sort/filter
  const [sortSheetKey, setSortSheetKey] = useState(0);
  const [filterSheetKey, setFilterSheetKey] = useState(0);
  const [locationQuery, setSelectLocationQuery] = useState<string>("");

  // ✅ Get user’s current location
  const { location } = useCurrentLocation();

  const [searchQuery, setSearchQuery] = useState<string>("");

  const locationState = useLocation();

  const data = locationState.state as LocationState | undefined;

  const [isOpen, setIsOpen] = useState<boolean>(false);
  // const dropdownRef = useRef<HTMLDivElement | null>(null);

  // ✅ Handle initial category from route state
  useEffect(() => {
    if (typeof data === "number") {
      setSelectedCategoryId(data);
    }
  }, [data]);

  // ✅ Fetch nearby shops reactively
  const {
    data: nearbyShops,
    isLoading,
    error,
  } = useQuery({
    enabled: !!location.lat,
    queryKey: [
      "nearby-shop",
      selectedCategoryId,
      selectedDistance,
      searchQuery,
      location.lat,
      location.lng,
    ],
    queryFn: () =>
      getNearByShops({
        lat: location.lat as number,
        lng: location.lng as number,
        distance: selectedDistance ? selectedDistance * 1000 : 1000000, // distance filter
        categoryId: selectedCategoryId || undefined,
        search: searchQuery,
      }),
  });

  // ✅ Fetch shop categories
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

  // ✅ Handle sort or filter selection
  const handleSort = (
    selections: Record<string, number>,
    sheetType: "sort" | "filter"
  ) => {
    const selectedCategory =
      selections["Sort by Category"] || selections["Filter by Category"];
    const selectedDistanceValue =
      selections["Sort by Distance"] || selections["Filter by Distance"];

    if (selectedCategory) {
      setSelectedCategoryId(selectedCategory);
    }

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

    // Remount sheet to close it
    if (sheetType === "sort") setSortSheetKey((prev) => prev + 1);
    if (sheetType === "filter") setFilterSheetKey((prev) => prev + 1);
  };

  return (
    <>
      <section className="mb-20 flex flex-col gap-5 w-full h-full px-5">
        <div className="pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white z-30">
          <SelectLocation
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            query={locationQuery}
            setQuery={setSelectLocationQuery}
          />
          <SearchText
            query={searchQuery}
            setQuery={setSearchQuery}
            placeholder="Search Shops"
          />

          <div className="flex gap-2">
            {/* 🟦 Sort Sheet */}
            {!isLoadingCategories && (
              <SheetWrapper
                key={sortSheetKey}
                trigger={
                  <SortButton name="Sort" className="w-full">
                    <ArrowDownWideNarrow />
                  </SortButton>
                }
                title="Sort"
                description="Choose sorting options"
                side="bottom"
              >
                <SortSheet
                  sections={[
                    {
                      title: "Sort by Category",
                      options: categories || [],
                    },
                    {
                      title: "Sort by Distance",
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
                  onSort={(selections) => handleSort(selections, "sort")}
                />
              </SheetWrapper>
            )}

            {/* 🟩 Filter Sheet (with distance filter) */}
            {!isLoadingCategories && (
              <SheetWrapper
                key={filterSheetKey}
                trigger={
                  <SortButton name="Filter" className="w-full">
                    <SlidersHorizontal />
                  </SortButton>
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
                  onSort={(selections) => handleSort(selections, "filter")}
                />
              </SheetWrapper>
            )}
          </div>
        </div>

        {/* Shop List */}
        <ItemList
          data={nearbyShops}
          name="Shop"
          isLoading={isLoading || isLoadingCategories}
          EmptyMessage="No shop available"
        />
      </section>

      <MobileNavbar />
    </>
  );
};

export default Shops;
