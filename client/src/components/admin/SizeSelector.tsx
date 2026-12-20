
import { Button } from "@/components/ui/button";

interface SizeSelectorProps {
  sizes: string[];
  onChange: (sizes: string[]) => void;
}

const AVAILABLE_SIZES = ["xs", "sm", "lg", "xl", "xxl"];

function SizeSelector({ sizes, onChange }: SizeSelectorProps) {
  const toggleSize = (selectedSize: string) => {
    if (sizes.includes(selectedSize)) {
      onChange(sizes.filter((size) => size !== selectedSize));
    } else {
      onChange([...sizes, selectedSize]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2 mt-1">
      {AVAILABLE_SIZES.map((size) => {
        const selected = sizes.includes(size);

        return (
          <Button
            key={size}
            type="button"
            variant="outline"
            onClick={() => toggleSize(size)}
            className={`h-10 min-w-11 rounded-lg border px-4 uppercase transition ${
              selected
                ? "border-slate-950 bg-slate-950 text-white hover:bg-slate-800 hover:text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-orange-400 hover:bg-orange-50"
            }`}
          >
            {size}
          </Button>
        );
      })}
    </div>
  );
}

export default SizeSelector;
