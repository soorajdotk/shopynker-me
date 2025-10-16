import { Fragment, useEffect, useRef, useState } from "react";
import { Combobox as HeadlessCombobox, Transition } from "@headlessui/react";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";

interface Option<T> {
  value: T;
  label: string;
}

interface ComboboxProps<T extends string | number> {
  value: T | null;
  onChange: (value: T | null) => void;
  onSearch?: (query: string) => void;
  onScrollBottom?: () => void;
  options?: Option<T>[];
  placeholder?: string;
  error?: string;
  loading?: boolean;
  label?: string;
}

export function Combobox<T extends string | number>({
  value,
  onChange,
  onSearch,
  onScrollBottom,
  options = [],
  placeholder = "Select...",
  error,
  label,
  loading = false,
}: ComboboxProps<T>) {
  const [query, setQuery] = useState<string>("");
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    onSearch?.(query);
  }, [query, onSearch]);

  const handleScroll = () => {
    if (!listRef.current) return;
    const { scrollHeight, scrollTop, clientHeight } = listRef.current;
    const isBottom = scrollHeight - scrollTop === clientHeight;
    if (isBottom && onScrollBottom) onScrollBottom();
  };

  return (
    <div className="w-full">
      <HeadlessCombobox value={value} onChange={onChange}>
        {label && (
          <div className="flex gap-1 pb-1">
            <label className="text-sm text-text-primary">{label}</label>
            <span className="text-red-500 text-sm font-semibold">*</span>
          </div>
        )}
        <div className="relative">
          <div className="flex w-full flex-col gap-1 border-2 border-[#EEEEEE] rounded-xl p-1">
            <HeadlessCombobox.Input
              className="w-full border-none py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 focus:outline-none"
              displayValue={(val: T) =>
                options.find((o) => o.value === val)?.label || ""
              }
              placeholder={placeholder}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setQuery(event.target.value)
              }
            />
            <HeadlessCombobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
              ) : (
                <ChevronsUpDown className="h-4 w-4 text-gray-400" />
              )}
            </HeadlessCombobox.Button>
          </div>

          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterLeave={() => setQuery("")}
          >
            <HeadlessCombobox.Options
              ref={listRef}
              className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
              onScroll={handleScroll}
            >
              {options.length === 0 && !loading ? (
                <div className="relative cursor-default select-none px-4 py-2 text-gray-500">
                  No results found.
                </div>
              ) : (
                options.map((option) => (
                  <HeadlessCombobox.Option
                    key={String(option.value)}
                    value={option.value}
                    className={({ active }: { active: boolean }) =>
                      `relative cursor-pointer select-none px-4 py-2 ${
                        active ? "bg-blue-500 text-white" : "text-gray-900"
                      }`
                    }
                  >
                    {({ selected }: { selected: boolean }) => (
                      <>
                        <span
                          className={`block truncate ${
                            selected ? "font-medium" : "font-normal"
                          }`}
                        >
                          {option.label}
                        </span>
                        {selected && (
                          <span className="absolute inset-y-0 right-4 flex items-center">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                      </>
                    )}
                  </HeadlessCombobox.Option>
                ))
              )}
              {loading && (
                <div className="px-4 py-2 text-center text-gray-500">
                  Loading...
                </div>
              )}
            </HeadlessCombobox.Options>
          </Transition>
        </div>
      </HeadlessCombobox>
      {error && (
        <p className="text-sm text-red-500 mt-1 pl-1 font-medium">{error}</p>
      )}
    </div>
  );
}

export default Combobox;
