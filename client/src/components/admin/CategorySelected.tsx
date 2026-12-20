
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CategorySelectedProps {
  value: string;
  onChange: (value: string) => void;
}

const CATEGORIES = [
  { id: "t-shirt", label: "T-Shirt" },
  { id: "hoodie", label: "Hoodie" },
  { id: "shorts", label: "Shorts" },
  { id: "jeans", label: "Jeans" },
];

function CategorySelected({ value, onChange }: CategorySelectedProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-11 w-full rounded-lg border-slate-200 bg-white mt-1">
        <SelectValue placeholder="Choose a category" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Product Categories</SelectLabel>
          {CATEGORIES.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default CategorySelected;
