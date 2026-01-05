"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-xl font-semibold">
        Something went wrong 😢
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Don’t worry, try again.
      </p>

      <Button className="mt-4" onClick={reset}>
        Retry
      </Button>
    </div>
  );
}
