import { useState } from "react";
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

const Product = () => {
  // Search text
  const [searchQuery, setSearchQuery] = useState("");

  // Distance filter only
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null);
  const [filterSheetKey, setFilterSheetKey] = useState(0);

  // 🔥 USE ONLY GLOBAL LOCATION (from Header / SelectLocation)
  const { customLocation } = useGlobalLocation();

  // 🔥 This is the ONLY location source now
  const activeLocation = customLocation;

  // Fetch nearby products based only on customLocation + filters
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery({
    enabled: !!activeLocation, // only fetch when user selected a location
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

  const handleFilter = (selections: Record<string, number>) => {
    const dist = selections["Filter by Distance"];

    if (dist) {
      const km = dist === 1 ? 1 : dist === 2 ? 2 : dist === 3 ? 5 : 10;
      setSelectedDistance(km);
    }

    setFilterSheetKey((prev) => prev + 1);
  };

  const clearFilters = () => {
    setSelectedDistance(null);
    setSearchQuery("");
    setFilterSheetKey((prev) => prev + 1);
  };

  if (isError)
    return <p className="text-center text-red-500">{error.message}</p>;

  return (
    <>
      {/* Header with Search + Filter */}
      <Header>
        <div className="flex gap-3">
          <SearchText
            query={searchQuery}
            setQuery={setSearchQuery}
            placeholder="Search Shops"
          />

          {/* Bottom Filter Sheet */}
          <SheetWrapper
            key={filterSheetKey}
            trigger={
              <div className="w-fit p-3 rounded-xl bg-gray-100">
                <Filter className="text-gray-600" />
              </div>
            }
            title="Filter"
            description="Filter shops by distance"
            side="bottom"
          >
            <SortSheet
              sections={[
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
              initialSelections={
                selectedDistance
                  ? { "Filter by Distance": selectedDistance }
                  : {}
              }
              onSort={handleFilter}
              onClear={clearFilters}
            />
          </SheetWrapper>
        </div>
      </Header>

      <section
        className={`${
          products?.length > 0 ? "h-fit" : "h-full"
        } flex flex-col gap-5 w-full  px-5 pt-5 pb-25`}
      >
        {/* Products List */}
        <ItemList
          data={products ?? []}
          name="Product"
          isLoading={isLoading}
          EmptyMessage="No product found"
        />
      </section>

      <MobileNavbar />
    </>
  );
};

export default Product;
