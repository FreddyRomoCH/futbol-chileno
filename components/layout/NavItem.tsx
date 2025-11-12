'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItemProps {
    path: string
    label: string
}

export default function NavItem({ path, label }: NavItemProps) {
    const pathname = usePathname()
    const isActive = pathname === path

    return (
        <Link 
            href={ path }
            className={`
                hover:bg-secondary rounded-lg px-4 py-2 transition
                ${isActive && "bg-secondary"}
            `}
        >
            { label }
        </Link>
    )
}