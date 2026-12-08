import Link from "next/link";
export default function Navbar() {
    return (
        <nav className="flex item-center justify-between p-4 border-b">
            <span className="text-xl font-bold">HandyHub</span>
            <div className="flex gap-6">
                <Link href='/'>Home</Link>
                <Link href='/providers'>Find a Handyman</Link>
            </div>
        </nav>
    )
}
