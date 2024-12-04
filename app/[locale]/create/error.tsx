"use client";

import { useEffect } from "react";
import { DefaultError } from "../../components/DefaultError/DefaultError.component";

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

  return <DefaultError onClick={reset} message={error.message} />;
}
