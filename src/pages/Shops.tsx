import SortButton from "@/components/Button/SortButton"
import SelectLocation from "@/components/Location/SelectLocation"
import MobileNavbar from "@/components/Navbar/MobileNavbar"
import SearchHeader from "@/components/Navbar/SearchHeader"
import SortSheet from "@/components/SortForm/SortSheet"
import SheetWrapper from "@/components/ui/SheetWrapper"
import ItemList from "@/components/UserProducts/ItemList"
import { getNearByShops } from "@/services/public/public_api"
import { useQuery } from "@tanstack/react-query"
import { ArrowDownWideNarrow, SlidersHorizontal } from "lucide-react"

const Shops = () => {

  const { data: narbyshops, isLoading, error } = useQuery({
      queryKey: ['nearby-shop'],
      queryFn: () => getNearByShops({
        lat: 12.9715,
        lng:  77.5945,
        distance: 1000000
      }),
    });

  // if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  console.log(narbyshops)
  return (
    <>
    <section className="mb-20 flex flex-col gap-5 w-full px-5">
      <div className="pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white z-30">
        <SelectLocation />

        <SearchHeader />

        <div className="flex gap-2">
          <SheetWrapper trigger={
              <SortButton name="Sort" className="flex-1">
                <ArrowDownWideNarrow/>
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
                onCancel={() => console.log("Cancelled")}
                onSort={(values) => console.log("Selected values:", values)}
              />

            }
            side="bottom"
          />
          
          <SheetWrapper  trigger={
              <SortButton name="Filter" className="flex-1">
                <SlidersHorizontal/>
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
                onCancel={() => console.log("Cancelled")}
                onSort={(values) => console.log("Selected values:", values)}
              />

            }
            side="bottom"
          /> 

        </div>

      </div>
  
        <ItemList data={narbyshops} name="Shop" isLoading={isLoading} EmptyMessage="No shop available"/>
      </section>

      <MobileNavbar />
    </>
  )
}

export default Shops