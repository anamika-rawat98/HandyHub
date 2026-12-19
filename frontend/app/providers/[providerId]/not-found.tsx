import Link from "next/link";

export default function ProviderNotFound() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold tracking-tight">Provider not found</h1>
      <Link href="/#categories" className="text-primary hover:underline">
        Browse services
      </Link>
    </>
  );
}
