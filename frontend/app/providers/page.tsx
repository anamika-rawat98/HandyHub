import Link from "next/link";

export default function ProvidersPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Find a provider</h1>
      <p className="mt-2 mb-5 text-muted-foreground">
        Choose a home service to see providers and compare prices.
      </p>
      <Link href="/#categories" className="font-medium text-primary underline underline-offset-4">
        Browse categories
      </Link>
    </>
  );
}
