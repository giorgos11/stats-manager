"use client";

import { useEffect } from "react";
import { DefaultError } from "../components/DefaultError/DefaultError.component";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  useEffect(() => {
    console.error("Error digest:", (error as any).digest);
    console.error("Full error:", error);

    if ((error as any).digest?.startsWith("NEXT_REDIRECT")) {
      throw error; // Re-throw it
    }
  }, [error]);

  return <DefaultError onClick={reset} message={error.message} />;
}
