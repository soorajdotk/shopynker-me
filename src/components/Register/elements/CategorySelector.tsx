import React, { useRef, useCallback, useEffect } from "react";
import type { ApiCategory } from "@/types/CategoryType";
import { Search, X } from "lucide-react";
import type { FieldErrors } from "react-hook-form";
import type { ShopFormData } from "@/components/Register/types/ShopFormData";

interface CategorySelectorProps {
  selectedCategoryIds: number[];
  onAddCategory: (id: number) => void;
  onRemoveCategory: (id: number) => void;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  isError: boolean;
  errors: FieldErrors<ShopFormData>; // ✅ FIXED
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

  const handleScroll = useCallback(() => {
    const listElement = listRef.current;
    if (listElement && !isFetchingNextPage && hasNextPage) {
      const isNearBottom =
        listElement.scrollTop + listElement.clientHeight >=
        listElement.scrollHeight * 0.9;

      if (isNearBottom) fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    const el = listRef.current;
    el?.addEventListener("scroll", handleScroll);
    return () => el?.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-center text-sm gap-1 mb-1">
        Shop Category <span className="text-red-500">*</span>
      </label>

      {/* SELECTED TAGS */}
      {selectedCategoryIds.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3 select-none">
          {selectedCategoryIds.map((id) => {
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
                  className="ml-1 text-red-500 hover:text-red-700 transition"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* SEARCH INPUT */}
      <div className="relative mb-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0000004D] w-4 h-4" />
        <input
          type="text"
          placeholder="Search business category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border py-2 pl-10 pr-3 bg-[#F4F4F5] rounded text-sm placeholder:text-[#0000004D]"
        />
      </div>

      {/* CATEGORY LIST */}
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
        ) : allCategories.length === 0 ? (
          <div className="p-2 text-center text-gray-500">
            No categories found for "{search}".
          </div>
        ) : (
          allCategories.map((cat) => {
            const selected = selectedCategoryIds.includes(cat.id);
            return (
              <div
                key={cat.id}
                onClick={() =>
                  selected ? onRemoveCategory(cat.id) : onAddCategory(cat.id)
                }
                className={`p-1 cursor-pointer flex justify-between items-center transition ${
                  selected
                    ? "bg-blue-100 font-semibold hover:bg-blue-200"
                    : "hover:bg-gray-100"
                }`}
              >
                <span className="text-sm">{cat.name}</span>
                {selected && (
                  <span className="text-blue-600 text-xs">Selected</span>
                )}
              </div>
            );
          })
        )}

        {/* Infinite Scroll Loading */}
        {(isFetchingNextPage || hasNextPage) && (
          <div className="p-2 text-center text-gray-500 bg-gray-50 text-sm">
            {isFetchingNextPage ? "Loading more..." : "Scroll down to load more"}
          </div>
        )}
      </div>

      {/* ERROR MESSAGE */}
      {errors.categories?.message && (
        <p className="text-red-500 text-sm mt-1">
          {errors.categories.message.toString()}
        </p>
      )}
    </div>
  );
};

export default CategorySelector;
