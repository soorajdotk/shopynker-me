import { Search, X } from "lucide-react";
import { useInfiniteQuery } from "@tanstack/react-query";
import type { ApiSubCategory } from "@/types/CategoryType";
import { useNewDebounce } from "@/hooks/useNewDebounce";
import { getSubCategories } from "@/services/admin/category_api";
import React, { useRef, useCallback, useEffect, useState } from "react";
import type { FieldErrors } from "react-hook-form";


// --- Component Props ---
interface SingleCategorySelectorProps {
  label: string;
  currentValue: number | null;
  onValueChange: (id: number | null) => void;
  errors: FieldErrors;
  inputName: string;
}

const SubCategorySelector: React.FC<SingleCategorySelectorProps> = ({
  label,
  currentValue,
  onValueChange,
  errors,
  inputName,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useNewDebounce(search, 500);

  // --- TanStack Query for Infinite Scrolling ---
  const {
    data: categoriesData,
    isError,
    isLoading: isInitialLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ["subcategories", debouncedSearch],
    queryFn: ({ pageParam = 1 }) =>
      getSubCategories({
        page: pageParam,
        limit: 10,
        search: debouncedSearch,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page * lastPage.limit < lastPage.total) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    staleTime: 5 * 60 * 1000,
  });

  const allCategories: ApiSubCategory[] =
    categoriesData?.pages.flatMap((page) => page.data) || [];

  const selectedCategory = allCategories.find((cat) => cat.id === currentValue);

  // --- Infinite Scroll Logic ---
  const handleScroll = useCallback(() => {
    const listElement = listRef.current;
    if (listElement && !isFetchingNextPage && hasNextPage) {
      const isNearBottom =
        listElement.scrollTop + listElement.clientHeight >=
        listElement.scrollHeight * 0.9;

      if (isNearBottom) {
        fetchNextPage();
      }
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    const listElement = listRef.current;
    listElement?.addEventListener("scroll", handleScroll);
    return () => {
      listElement?.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  // --- Selection Handlers ---
  const handleToggleCategory = (id: number) => {
    // If the same ID is clicked, unselect it (set to null), otherwise select the new ID
    const newId = id === currentValue ? null : id;
    onValueChange(newId);
  };

  const handleClearSelection = () => {
    onValueChange(null);
    setSearch(""); // Optionally clear search when clearing selection
  };

  // Get error message if it exists
  const errorMessage = errors[inputName]?.message?.toString();
  const hasError = !!errorMessage;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={`${inputName}-search`}
        className="flex items-center text-sm gap-1 mb-1"
      >
        {label}
        <span className="text-red-500">*</span>
      </label>

      {/* Selected Category Tag */}
      {selectedCategory && (
        <div className="flex flex-wrap gap-2 select-none mb-2 w-full ">
          <div className="flex items-center bg-white border-2  border-gray-300 px-3 py-2 rounded-md justify-between  w-full">
            <span>{selectedCategory.name}</span>
            <button
              type="button"
              onClick={handleClearSelection}
              className="ml-1 text-blue-700 font-bold hover:text-blue-900 cursor-pointer transition flex items-center"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Search Input Box & Category List Container */}
      {!selectedCategory && (
        <>
          <div className="relative mb-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0000004D] w-4 h-4" />
            <input
              id={`${inputName}-search`}
              type="text"
              placeholder={`Search ${label.toLowerCase()}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full border py-2 pl-10 pr-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm focus:outline-none focus:ring-2 
                ${hasError
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#E9E9E9]"
                }`}
            />
          </div>

          <div
            ref={listRef}
            className={`border rounded max-h-48 overflow-y-auto ${hasError ? "border-red-500" : "border-gray-300"
              }`}
          >
            {isError && (
              <div className="p-2 text-center text-red-500">
                Error loading data.
              </div>
            )}
            {(isLoading || isInitialLoading) && allCategories.length === 0 ? (
              <div className="p-2 text-center text-gray-500">
                Loading {label.toLowerCase()}...
              </div>
            ) : allCategories.length === 0 && !isLoading ? (
              <div className="p-3 text-center text-gray-500 flex flex-col gap-2 items-center">
                <span>No {label.toLowerCase()} found for "{search}".</span>
                <button
                  type="button"
                  onClick={() => window.open("/admin/subcategories", "_blank")}
                  className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium transition-colors"
                >
                  + Add New Sub Category
                </button>
              </div>
            ) : (
              allCategories.map((cat: ApiSubCategory) => (
                <div
                  key={cat.id}
                  onClick={() => handleToggleCategory(cat.id)}
                  className={`p-2 cursor-pointer transition flex justify-between items-center ${currentValue === cat.id
                      ? "bg-blue-50 font-semibold hover:bg-blue-100"
                      : "hover:bg-gray-100"
                    }`}
                >
                  <span className="text-sm">{cat.name}</span>
                  {currentValue === cat.id && (
                    <span className="text-blue-600 text-xs">Selected</span>
                  )}
                </div>
              ))
            )}

            {/* Loading Indicator for Infinite Scroll */}
            {(isFetchingNextPage || hasNextPage) && (
              <div className="p-2 text-center text-gray-500 bg-gray-50 border-t border-gray-200">
                {isFetchingNextPage
                  ? "Loading more..."
                  : "Scroll down to load more"}
              </div>
            )}
          </div>
        </>
      )}

      {/* React Hook Form Error Message */}
      {hasError && <p className="text-red-500 text-sm mt-1">{errorMessage}</p>}
    </div>
  );
};

export default SubCategorySelector;
