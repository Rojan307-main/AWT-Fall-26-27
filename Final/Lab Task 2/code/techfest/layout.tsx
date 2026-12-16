import Link from "next/link"


export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <nav className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
                <Link href="/techfest" className="text-md font-bold md:text-xl">AIUB Tech Fest 2026</Link>
                <div className="flex gap-2 text-sm md:gap-6 md:text-base">
                <Link href="/techfest" className="hover:text-sky-400">Home</Link>
                <Link href="/techfest/events" className="hover:text-sky-400">Events</Link>
                <Link href="/techfest/register" className="hover:text-sky-400">Register</Link>
                </div>
            </nav>

            <main className="mx-auto p-4 md:p-8">{children}</main>
        </div>
    )
}