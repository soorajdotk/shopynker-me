import MobileNavbar from "@/components/Navbar/MobileNavbar";
import SearchText from "@/components/Search/SearchText";
import ItemList from "@/components/UserProducts/ItemList";
import {
  getNearByShops,
  getNearByShopsProduct,
} from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, Filter } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useCurrentLocation } from "@/hooks/useCurrentLocation"; // ✅ import your hook
import { useNavigate } from "react-router-dom";

type SearchType = "shop" | "product";

function Search() {
  const [query, setQuery] = useState<string>("");
  const [type, setType] = useState<SearchType>("shop");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // ✅ Get user’s current location
  const {
    location,
    isError: isErrorLocation,
    error: locationError,
  } = useCurrentLocation();

  // --- Close dropdown on outside click ---
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Fetch data only once we have location
  const { data, isLoading, error } = useQuery({
    enabled: !!location.lat,
    queryKey: ["search", type, query, location.lat, location.lng],
    queryFn: () => {
      const params = {
        lat: location.lat as number,
        lng: location.lng as number,
        distance: 1000000,
        search: query,
      };
      return type === "shop"
        ? getNearByShops(params)
        : getNearByShopsProduct(params);
    },
  });

  return (
    <>
      <header
        tabIndex={0}
        className="flex items-center justify-between gap-3 p-5 max-md:p-4 max-sm:p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)]"
      >
        <ChevronLeft className="cursor-pointer" onClick={() => navigate("/")}/>

        <SearchText query={query} setQuery={setQuery} />

        <div className="relative" ref={dropdownRef}>
          <Filter
            className="cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          />

          {isOpen && (
            <div className="absolute right-0 mt-2 text-black bg-white shadow-lg rounded-md p-3 flex flex-col gap-2 z-50">
              <button
                className={`px-3 py-1 rounded ${
                  type === "shop" ? "bg-blue-500 text-white" : ""
                }`}
                onClick={() => {
                  setType("shop");
                  setIsOpen(false);
                }}
              >
                Shop
              </button>
              <button
                className={`px-3 py-1 rounded ${
                  type === "product" ? "bg-blue-500 text-white" : ""
                }`}
                onClick={() => {
                  setType("product");
                  setIsOpen(false);
                }}
              >
                Product
              </button>
            </div>
          )}
        </div>
      </header>

      {/* --- Item List Section --- */}
      <section className="flex flex-col gap-5 w-full h-full px-5 py-5">
        <ItemList
          data={data ?? []}
          name={type === "shop" ? "Shop" : "Product"}
          isLoading={isLoading}
          EmptyMessage={`No ${
            type === "shop" ? "shops" : "products"
          } available`}
          error={locationError}
          isError={isErrorLocation}
        />

        {error && (
          <p className="text-red-500">
            {(error as Error).message || "Something went wrong"}
          </p>
        )}
      </section>

      {/* <MobileNavbar /> */}
    </>
  );
}

export default Search;
