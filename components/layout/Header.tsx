import Link from "next/link";
import { navLinks } from "@/constants/navLinks";
import NavItem from "./NavItem";

export default function Header () {

    return (
        <header
            className="bg-primary text-white w-full p-4 flex justify-start items-center gap-8"
        >
            <h1 className="text-white font-semibold text-lg">
                Fútbol Chileno
            </h1>

            <div 
                className="font-light"
            >
                <nav 
                    className="flex justify-between items-center gap-8"
                >
                    { navLinks && navLinks.map((link) => (
                        <NavItem 
                            key={ link.path } 
                            label={ link.label }
                            path={ link.path }
                        />
                    )) }
                </nav>
            </div>
        </header>
    )
}