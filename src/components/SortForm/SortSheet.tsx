import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SheetClose } from "@/components/ui/sheet";

export type Option = {
  id: number;
  name: string;
  type: string;
  subCategories: string[];
};

export type SectionData = {
  title: string;
  options: Option[];
};

type SectionProps = {
  title: string;
  options: Option[];
  selected: number;
  onSelect: (value: number) => void;
};

const SortSection = ({ title, options, selected, onSelect }: SectionProps) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="w-full">
      <button
        className="flex justify-between items-center w-full py-3 font-medium"
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {open && (
        <div className="flex flex-col gap-2">
          {options.map((opt) => (
            <label
              key={opt.id}
              className={`flex items-center gap-3 bg-[#F9F9F9] px-4 py-2 rounded-md cursor-pointer ${
                selected === opt.id ? "ring-2 ring-blue-500" : ""
              }`}
            >
              <input
                type="radio"
                name={title}
                value={opt.id}
                checked={selected === opt.id}
                onChange={() => onSelect(opt.id)}
                className="accent-blue-500"
              />
              {opt.name}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

type SortSheetProps = {
  sections: SectionData[];
  onCancel?: () => void;
  onSort?: (selectedValues: Record<string, number>) => void;
  onClear?: () => void;
  initialSelections?: Record<string, number>;
};

const SortSheet = ({
  sections,
  onCancel,
  onSort,
  onClear,
  initialSelections = {},
}: SortSheetProps) => {
  const [selections, setSelections] = useState<Record<string, number>>(initialSelections);

  useEffect(() => {
    setSelections(initialSelections);
  }, [initialSelections]);

  const handleSelect = (sectionTitle: string, value: number) => {
    setSelections((prev) => ({
      ...prev,
      [sectionTitle]: value,
    }));
  };

  const handleFilterClick = () => {
    onSort?.(selections);
  };

  return (
    <div className="bg-white rounded-lg p-5 max-h-[80vh] overflow-y-scroll">
      <div className="flex flex-col gap-4">
        {sections.map((section) => (
          <SortSection
            key={section.title}
            title={section.title}
            options={section.options}
            selected={selections[section.title] || 0}
            onSelect={(value) => handleSelect(section.title, value)}
          />
        ))}
      </div>

      <div className="flex gap-3 mt-6">
        {/* Clear Button */}
        <SheetClose asChild>
          <button
            className="flex-1 py-3 bg-gray-100 rounded-md font-medium"
            onClick={onClear}
          >
            Clear
          </button>
        </SheetClose>

        {/* Cancel */}
        <SheetClose asChild>
          <button
            className="flex-1 py-3 bg-gray-200 rounded-md font-medium"
            onClick={onCancel}
          >
            Cancel
          </button>
        </SheetClose>

        {/* Apply Filter */}
        <SheetClose asChild>
          <button
            className="flex-1 py-3 bg-blue-600 text-white rounded-md font-medium"
            onClick={handleFilterClick}
          >
            Filter
          </button>
        </SheetClose>
      </div>
    </div>
  );
};

export default SortSheet;
