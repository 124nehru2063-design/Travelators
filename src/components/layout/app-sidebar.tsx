import Link from "next/link";
import { Icons } from "../icons";
import { AppSidebarNav } from "./app-sidebar-nav";

export function AppSidebar() {
    return (
        <div className="hidden border-r bg-card md:block w-64">
            <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex h-16 items-center border-b px-6">
                    <Link href="/dashboard" className="flex items-center gap-2 font-semibold font-headline text-primary">
                        <Icons.logo className="h-6 w-6" />
                        <span>Walkway Station</span>
                    </Link>
                </div>
                <div className="flex-1">
                    <AppSidebarNav />
                </div>
            </div>
        </div>
    );
}
