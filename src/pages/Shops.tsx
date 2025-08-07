import SortButton from "@/components/Button/SortButton"
import SelectLocation from "@/components/Location/SelectLocation"
import SearchHeader from "@/components/Navbar/SearchHeader"
import ProductList from "@/components/UserProducts/ProductList"
import { ArrowDownWideNarrow, SlidersHorizontal } from "lucide-react"

const Shops = () => {
  return (
    <section className="mb-20 flex flex-col gap-3 w-full">
      <div className=" px-5 pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white">
        <SelectLocation />

        <SearchHeader />

        <div className="flex gap-2">
          <SortButton name="Sort">
            <ArrowDownWideNarrow/>
          </SortButton>
          
          <SortButton name="Filter">
            <SlidersHorizontal/>
          </SortButton>
        </div>

      </div>
  
        <ProductList name="Shop"/>
      </section>
  )
}

export default Shops