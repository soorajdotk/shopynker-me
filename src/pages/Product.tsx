import { useState } from "react";
import { Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import SortSheet from "@/components/SortForm/SortSheet";
import SearchText from "@/components/Search/SearchText";
import SelectLocation from "@/components/Location/SelectLocation";
import MobileNavbar from "@/components/Navbar/MobileNavbar";

import { getNearByShopsProduct } from "@/services/public/public_api";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";

const Product = () => {
  // Search text
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Distance filter only
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null);
  const [filterSheetKey, setFilterSheetKey] = useState(0);

  // Location selection
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [locationQuery, setLocationQuery] = useState<string>("");
  const [customLocation, setCustomLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Live GPS hook
  const {
    location,
    isError: isErrorLocation,
    error: locationError,
  } = useCurrentLocation();

  // Determine which location to use → custom or GPS
  const activeLocation = customLocation || location;

  // Fetch nearby shop product
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery({
    enabled: !!(activeLocation?.lat && activeLocation?.lng),
    queryKey: [
      "nearby-product",
      selectedDistance,
      searchQuery,
      activeLocation?.lat,
      activeLocation?.lng,
    ],
    queryFn: () =>
      getNearByShopsProduct({
        lat: activeLocation!.lat as number,
        lng: activeLocation!.lng as number,
        distance: selectedDistance ? selectedDistance * 1000 : 1000000,
        search: searchQuery,
      }),
  });

  // 🧹 Filter Handler (Distance Only)
  const handleFilter = (selections: Record<string, number>) => {
    const dist = selections["Filter by Distance"];

    if (dist)
      setSelectedDistance(
        dist === 1 ? 1 : dist === 2 ? 2 : dist === 3 ? 5 : 10
      );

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
      <section className="mb-20 flex flex-col gap-5 w-full h-full px-5">
        <div className="pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white z-30">
          {/* Location Selector */}
          <SelectLocation
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            query={locationQuery}
            setQuery={setLocationQuery}
            onLocationSelect={(coords) => {
              if (coords.isCurrent) {
                setCustomLocation(null);
              } else {
                setCustomLocation({ lat: coords.lat, lng: coords.lng });
              }
            }}
          />

          <div className="flex gap-3">
            <SearchText
              query={searchQuery}
              setQuery={setSearchQuery}
              placeholder="Search Shops"
            />

            <div className="flex gap-2">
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
                    ...(selectedDistance
                      ? { "Filter by Distance": selectedDistance }
                      : {}),
                  }}
                  onSort={handleFilter}
                  onClear={clearFilters}
                />
              </SheetWrapper>
            </div>
          </div>
        </div>

        {/* Product List */}
        <ItemList
          data={products ?? []}
          name="Product"
          isLoading={isLoading}
          EmptyMessage="No product found"
          error={locationError}
          isError={isErrorLocation}
        />
      </section>

      <MobileNavbar />
    </>
  );
};

export default Product;
