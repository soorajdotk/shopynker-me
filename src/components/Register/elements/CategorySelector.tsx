import React, { useRef, useCallback, useEffect } from "react";
import type { ApiCategory } from "@/types/CategoryType";
import { Search, X } from "lucide-react";

interface CategorySelectorProps {
  selectedCategoryIds: number[];
  onAddCategory: (id: number) => void;
  onRemoveCategory: (id: number) => void;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  isError: boolean;
  errors: { categories: { message: string } };
  allCategories: ApiCategory[];
  fetchNextPage: () => void;
  hasNextPage: boolean | undefined;
  isFetchingNextPage: boolean;
  isLoading: boolean;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategoryIds,
  onAddCategory,
  onRemoveCategory,
  search,
  setSearch,
  isError,
  errors,
  allCategories,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
  isLoading,
}) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Function to handle scroll and trigger fetchNextPage
  const handleScroll = useCallback(() => {
    const listElement = listRef.current;
    if (listElement && !isFetchingNextPage && hasNextPage) {
      // Check if the user has scrolled near the bottom (e.g., 90% of the way)
      const isNearBottom =
        listElement.scrollTop + listElement.clientHeight >=
        listElement.scrollHeight * 0.9;

      if (isNearBottom) {
        fetchNextPage();
      }
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  // Attach and cleanup the scroll listener
  useEffect(() => {
    const listElement = listRef.current;
    listElement?.addEventListener("scroll", handleScroll);

    return () => {
      listElement?.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor="category-search"
        className="flex items-center text-sm gap-1 mb-1" // Added margin-bottom
      >
        Shop Category<span className="text-red-500">*</span>
      </label>

      {selectedCategoryIds.length > 0 && (
        <div className="flex flex-wrap gap-2 select-none mb-3">
          {selectedCategoryIds.map((id: number) => {
            const cat = allCategories.find((c) => c.id === id);
            return (
              <div
                key={id}
                className="flex items-center bg-gray-200 px-2 py-1 rounded-full text-sm"
              >
                <span>{cat?.name || `ID: ${id}`}</span>
                <button
                  type="button"
                  onClick={() => onRemoveCategory(id)}
                  className="ml-1 text-red-500 font-bold hover:text-red-700 transition flex items-center"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. Search Input Box */}
      <div className="relative mb-1">
        {" "}
        {/* Added margin-bottom */}
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0000004D] w-4 h-4" />{" "}
        {/* Adjusted icon size */}
        <input
          id="category-search"
          type="text"
          placeholder="Search business category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border py-2 pl-10 pr-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 3. Category List Container */}
      <div
        ref={listRef}
        className="border border-gray-300 rounded max-h-48 overflow-y-auto"
      >
        {isError && (
          <div className="p-2 text-center text-red-500">
            Error loading categories.
          </div>
        )}
        {isLoading && allCategories.length === 0 ? (
          <div className="p-2 text-center text-gray-500">
            Loading categories...
          </div>
        ) : allCategories.length === 0 && !isLoading ? (
          <div className="p-2 text-center text-gray-500">
            No categories found for "{search}".
          </div>
        ) : (
          allCategories.map((cat: ApiCategory) => (
            <div
              key={cat.id}
              onClick={() =>
                selectedCategoryIds.includes(cat.id)
                  ? onRemoveCategory(cat.id)
                  : onAddCategory(cat.id)
              }
              className={`p-1 cursor-pointer transition flex justify-between items-center ${
                selectedCategoryIds.includes(cat.id)
                  ? "bg-blue-100 font-semibold hover:bg-blue-200" // Highlight selected item
                  : "hover:bg-gray-100"
              }`}
            >
              <span className="text-sm">{cat.name}</span>
              {selectedCategoryIds.includes(cat.id) && (
                <span className="text-blue-600 text-xs">Selected</span>
              )}
            </div>
          ))
        )}

        {/* Loading Indicator for Infinite Scroll */}
        {(isFetchingNextPage || hasNextPage) && (
          <div className="p-2 text-center text-gray-500 bg-gray-50 border-t border-gray-200 text-sm">
            {isFetchingNextPage
              ? "Loading more..."
              : "Scroll down to load more"}
          </div>
        )}
      </div>

      {/* React Hook Form Error Message */}
      {errors.categories && (
        <p className="text-red-500 text-sm mt-1">
          {errors.categories?.message?.toString()}
        </p>
      )}
    </div>
  );
};

export default CategorySelector;
