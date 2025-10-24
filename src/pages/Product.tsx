import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SortButton from "@/components/Button/SortButton";

import SortSheet from "@/components/SortForm/SortSheet";
import type { Option } from "@/components/SortForm/SortSheet";

import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import SearchHeader from "@/components/Navbar/SearchHeader";
import SelectLocation from "@/components/Location/SelectLocation";
import { getNearByShopsProduct } from "@/services/public/public_api";
import { ArrowDownWideNarrow, SlidersHorizontal } from "lucide-react";
import SearchText from "@/components/Search/SearchText";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";

const Product = () => {
  const [query, setQuery] = useState<string>("");
  const [selectedSortId, setSelectedSortId] = useState<number | null>(null);
  const [selectedFilterId, setSelectedFilterId] = useState<number | null>(null);
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null);

  // ✅ Get user’s current location
  const { location } = useCurrentLocation();

  // ✅ Fetch nearby products reactively
  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    enabled: !!location.lat,
    queryKey: [
      "nearby-shop-product",
      selectedSortId,
      selectedFilterId,
      selectedDistance,
      query,
      location.lat,
      location.lng,
    ],
    queryFn: () =>
      getNearByShopsProduct({
        lat: location.lat as number,
        lng: location.lng as number,
        distance: selectedDistance ? selectedDistance * 10000 : 1000000,
        search: query,
      }),
  });

  if (isError)
    return (
      <p className="text-center text-red-500 py-10">Error: {error?.message}</p>
    );

  // ✅ Sort handler
  const handleSort = (selections: Record<string, number>) => {
    const sortId = selections["Sort by Price"];
    if (sortId) setSelectedSortId(sortId);
  };

  // ✅ Filter handler (category + distance)
  const handleFilter = (selections: Record<string, number>) => {
    // Category
    const filterId = selections["Filter by category"];
    if (filterId) setSelectedFilterId(filterId);

    // Distance
    const distanceSelection = selections["Filter by Distance"];
    if (distanceSelection) {
      setSelectedDistance(
        distanceSelection === 1
          ? 1
          : distanceSelection === 2
          ? 2
          : distanceSelection === 3
          ? 5
          : 10
      );
    }
  };

  // Sorting options
  const sortOptions: Option[] = [
    { id: 1, name: "Low to High", type: "price", subCategories: [] },
    { id: 2, name: "High to Low", type: "price", subCategories: [] },
  ];

  // Filtering options
  const filterOptions: Option[] = [
    { id: 1, name: "Restaurant", type: "category", subCategories: [] },
    { id: 2, name: "Hotel", type: "category", subCategories: [] },
    { id: 3, name: "Electric", type: "category", subCategories: [] },
    { id: 4, name: "Cool Bar", type: "category", subCategories: [] },
  ];

  return (
    <>
      <section className="mb-20 flex flex-col gap-5 w-full h-full px-5">
        <div className="pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white z-30">
          {/* <SelectLocation /> */}
          <SearchText
            query={query}
            setQuery={setQuery}
            placeholder="Search Products"
          />

          <div className="flex gap-2 pb-2">
            {/* Sort Sheet */}
            <SheetWrapper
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
                sections={[{ title: "Sort by Price", options: sortOptions }]}
                onSort={handleSort}
              />
            </SheetWrapper>

            {/* Filter Sheet */}
            <SheetWrapper
              trigger={
                <SortButton name="Filter" className="w-full">
                  <SlidersHorizontal />
                </SortButton>
              }
              title="Filter"
              description="Filter products by category or distance"
              side="bottom"
            >
              <SortSheet
                sections={[
                  { title: "Filter by category", options: filterOptions },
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
                onSort={handleFilter}
              />
            </SheetWrapper>
          </div>
        </div>

        {/* Products List */}
        <ItemList
          data={product ?? []}
          name="Product"
          isLoading={isLoading}
          EmptyMessage="No Product available"
        />
      </section>

      <MobileNavbar />
    </>
  );
};

export default Product;
