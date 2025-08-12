import SortButton from "@/components/Button/SortButton";
import SelectLocation from "@/components/Location/SelectLocation";
import SearchHeader from "@/components/Navbar/SearchHeader";
import ProductList from "@/components/UserProducts/ProductList";
import apiClient from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";
import { ArrowDownWideNarrow } from "lucide-react";
import { SlidersHorizontal } from 'lucide-react';

const Product = () => {

  const { data:product, isLoading, isError, error } = useQuery({
    queryKey: ['product'],
    queryFn: async ()=>{
      const res = await apiClient.get('/products');
      return res.data;
    }
  })

  console.log(product);
  
  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Error: {error?.message};</p>

  
  return (
    <section className="mb-20 flex flex-col gap-5 w-full px-5">
      <div className="pt-5 flex flex-col gap-3 w-full sticky top-0 bg-white">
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
      
      <ProductList name="Product"/>
    </section>
  );
};

export default Product;
