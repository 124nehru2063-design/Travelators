"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Star, Ticket, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/favorites", icon: Star, label: "Favorites" },
    { href: "/passes", icon: Ticket, label: "Passes" },
    { href: "/profile", icon: User, label: "Profile" },
];

export function AppSidebarNav({ isMobile = false }: { isMobile?: boolean }) {
    const pathname = usePathname();
    const navClass = isMobile ? "text-lg font-medium" : "text-sm font-medium";

    return (
        <nav className={cn("grid items-start gap-2", isMobile ? "px-2" : "p-4")}>
            {navItems.map(({ href, icon: Icon, label }) => {
                const isActive = pathname === href;
                return (
                    <Link
                        key={href}
                        href={href}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                            isActive ? "bg-secondary text-primary" : "text-muted-foreground",
                            navClass
                        )}
                    >
                        <Icon className="h-4 w-4" />
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
