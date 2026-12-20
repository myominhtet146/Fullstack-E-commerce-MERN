
import { Button } from "@/components/ui/button";
import { ImagePlus, X } from "lucide-react";
import { useRef } from "react";

export interface ImageItem {
  file?: File;
  public_alt?: string;
  url? : string
}

interface ImageUploadProps {
  images: ImageItem[];
  onChange: (images: ImageItem[]) => void;
}

function ImageUpload({ images, onChange }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    const newImages = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    onChange([...images, ...newImages]);

    e.target.value = "";
  };

  const removeImage = (index: number) => {
    const selectedImage = images[index];

    if (selectedImage?.file && selectedImage?.url?.startsWith("blob:")) {
      URL.revokeObjectURL(selectedImage.url);
    }

    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {images.map((image, index) => (
          <div
            key={`${image.url}-${index}`}
            className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
          >
            <img
              src={image.url || image.url}
              alt={image.public_alt || `Product image ${index + 1}`}
              className={`h-32 w-full object-cover transition duration-300 group-hover:scale-105 ${image.file && "border-2 border-black rounded-xl"}`}
            />

            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-slate-600 shadow-sm transition hover:bg-red-500 hover:text-white"
              aria-label="Remove image"
            >
              <X size={15} />
            </button>

            <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-2 py-1 text-center text-xs text-white">
              Image {index + 1}
            </div>
          </div>
        ))}
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        className="flex"
      >
        <Button
          type="button"
          variant="outline"
          className="rounded-xl border-slate-200"
        >
          <ImagePlus className="mr-2 h-4 w-4" />
          Choose Images
        </Button>
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

export default ImageUpload;
