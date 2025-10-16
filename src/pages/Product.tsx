import { useQuery } from "@tanstack/react-query";
import SortButton from "@/components/Button/SortButton";
import SortSheet from "@/components/SortForm/SortSheet";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import SearchHeader from "@/components/Navbar/SearchHeader";
import SelectLocation from "@/components/Location/SelectLocation";
import { getNearByShopsProduct } from "@/services/public/public_api";
import { ArrowDownWideNarrow, SlidersHorizontal } from "lucide-react";

const Product = () => {
  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["nearby-shop-product"],
    queryFn: () =>
      getNearByShopsProduct({
        lat: 12.9715,
        lng: 77.5945,
        distance: 1000000000000,
      }),
  });

  if (isError)
    return (
      <p className="text-center text-red-500 py-10">Error: {error?.message}</p>
    );

  return (
    <>
      <section className="mb-20 flex flex-col gap-5 w-full px-5">
        <div className="pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white z-30">
          <SelectLocation />
          <SearchHeader />

          <div className="flex gap-2 pb-2">
            <SheetWrapper
              trigger={
                <SortButton name="Sort" className="w-full">
                  <ArrowDownWideNarrow />
                </SortButton>
              }
              title="Sort"
              description="Fill in the details to add new product"
              children={
                <SortSheet
                  sections={[
                    {
                      title: "Sort by Price",
                      options: [
                        { label: "Low to High", value: "low" },
                        { label: "< 2 km", value: "2km" },
                        { label: "< 5 km", value: "5km" },
                        { label: "< 10 km", value: "10km" },
                      ],
                    },
                    {
                      title: "Sort by distance",
                      options: [
                        { label: "< 1 km", value: "1km" },
                        { label: "< 2 km", value: "2km" },
                        { label: "< 5 km", value: "5km" },
                        { label: "< 10 km", value: "10km" },
                      ],
                    },
                    {
                      title: "Sort by future",
                      options: [
                        { label: "< 1 km", value: "1km" },
                        { label: "< 2 km", value: "2km" },
                        { label: "< 5 km", value: "5km" },
                        { label: "< 10 km", value: "10km" },
                      ],
                    },
                  ]}
                />
              }
              side="bottom"
            />

            <SheetWrapper
              trigger={
                <SortButton name="Filter" className="w-full">
                  <SlidersHorizontal />
                </SortButton>
              }
              title="Filter"
              description="Fill in the details to add new product"
              children={
                <SortSheet
                  sections={[
                    {
                      title: "Filter by category",
                      options: [
                        { label: "Restaurant", value: "Restaurant" },
                        { label: "Hotel", value: "Hotel" },
                        { label: "Electric", value: "Electric" },
                        { label: "Cool Bar", value: "Cool Bar" },
                      ],
                    },
                    {
                      title: "Sort by future",
                      options: [
                        { label: "< 1 km", value: "1km" },
                        { label: "< 2 km", value: "2km" },
                        { label: "< 5 km", value: "5km" },
                        { label: "< 10 km", value: "10km" },
                      ],
                    },
                  ]}
                />
              }
              side="bottom"
            />
          </div>
        </div>

        <ItemList
          data={product}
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
