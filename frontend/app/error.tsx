"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div role="alert">
      <h1 className="mb-4 text-2xl font-semibold">We couldn’t load this page.</h1>
      <Button onClick={retry}>Try again</Button>
    </div>
  );
}
