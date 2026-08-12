
"use client";

import { Loader2 } from "lucide-react";

interface AppLoaderProps {
  text?: string;
  fullScreen?: boolean;
}

export default function AppLoader({
  text = "Loading...",
  fullScreen = true,
}: AppLoaderProps) {
  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-[9999] flex items-center justify-center bg-white/80 backdrop-blur-sm"
          : "flex min-h-[300px] items-center justify-center"
      }
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200" />

          <Loader2
            size={32}
            className="animate-spin text-blue-600"
          />
        </div>

        <p className="text-sm font-medium text-gray-600">
          {text}
        </p>
      </div>
    </div>
  );
}

