import { LoaderCircle } from "lucide-react";

interface LoaderProps {
  fullScreen?: boolean;
  text?: string;
}

function Loader({
  fullScreen = false,
  text = "Loading...",
}: LoaderProps) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-4 ${
        fullScreen ? "min-h-screen bg-white" : "min-h-[250px] py-12"
      }`}
    >
      {/* Spinner */}
      <div className="relative flex h-14 w-14 items-center justify-center sm:h-16 sm:w-16">
        <div className="absolute inset-0 rounded-full border-[3px] border-gray-200" />

        <LoaderCircle
          className="h-14 w-14 animate-spin text-black sm:h-16 sm:w-16"
          strokeWidth={2}
        />
      </div>

      {/* Loading Text */}
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-800 sm:text-base">
          {text}
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Please wait while we prepare everything.
        </p>
      </div>
    </div>
  );
}

export default Loader;
