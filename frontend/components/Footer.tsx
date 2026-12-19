import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <span>© {new Date().getFullYear()} HandyHub</span>
        <Link href="/" className="hover:underline">Home</Link>
      </div>
    </footer>
  );
}
