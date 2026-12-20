import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";
import { useState } from "react";

interface ColorPickerProps {
  colors: string[];
  onChange: (colors: string[]) => void;
}

function ColorPicker({ colors, onChange }: ColorPickerProps) {
  const [inputColor, setInputColor] = useState("#000000");

  const addColor = () => {
    if (!colors.includes(inputColor)) {
      onChange([...colors, inputColor]);
    }
  };

  const removeColor = (selectedColor: string) => {
    onChange(colors.filter((color) => color !== selectedColor));
  };

  return (
    <div className="space-y-4 mt-1">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3">
          <Input
            type="color"
            value={inputColor}
            onChange={(e) => setInputColor(e.target.value)}
            className="h-8 w-10 cursor-pointer border-0 p-0"
          />
          <span className="text-xs font-medium uppercase text-slate-500">
            {inputColor}
          </span>
        </div>

        <Button
          type="button"
          onClick={addColor}
          className="h-11 rounded-xl bg-slate-950 px-5 hover:bg-orange-600"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Color
        </Button>
      </div>

      {colors.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <div
              key={color}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3"
            >
              <div
                style={{ backgroundColor: color }}
                className="h-7 w-7 rounded-full border border-slate-200"
              />

              <span className="text-xs font-medium uppercase text-slate-600">
                {color}
              </span>

              <button
                type="button"
                onClick={() => removeColor(color)}
                className="ml-1 rounded-full p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                aria-label={`Remove ${color}`}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">
          No colors selected yet.
        </p>
      )}
    </div>
  );
}

export default ColorPicker;
