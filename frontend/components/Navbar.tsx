import { House } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <House className="size-9 rounded-xl bg-primary p-2 text-white" />
          HandyHub
        </Link>
        <Link href="/#categories" className="text-sm font-medium text-primary hover:underline">
          Browse services
        </Link>
      </nav>
    </header>
  );
}
