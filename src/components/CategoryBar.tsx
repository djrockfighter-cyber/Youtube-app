import { CATEGORIES } from "../types";

interface CategoryBarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryBar({ selectedCategory, onSelectCategory }: CategoryBarProps) {
  return (
    <div className="sticky top-14 left-0 right-0 bg-white z-30 py-3 px-4 overflow-x-auto scrollbar-hide flex gap-3">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            selectedCategory === category
              ? "bg-black text-white"
              : "bg-gray-100 hover:bg-gray-200 text-black"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
