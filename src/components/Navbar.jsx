import { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";

const navItems = [
    { label: "Home", href: "#home" },
    {
        label: "Live Bootcamp",
        href: "#bootcamp",
        dropdown: [
            { label: "UI/UX Design Bootcamp", href: "#bootcamp-uiux" },
            { label: "Full Stack MERN Bootcamp", href: "#bootcamp-mern" },
        ],
    },
    {
        label: "Master Class",
        href: "#masterclass",
        dropdown: [
            { label: "UI/UX Design with AI & Figma", href: "#masterclass-uiux-ai" },
            { label: "Portfolio Review Session", href: "#masterclass-portfolio" },
        ],
    },
    { label: "Crash Courses", href: "#crash-courses" },
    { label: "Student Review", href: "#reviews" },
    { label: "Blogs", href: "#blogs" },
    { label: "Careers", href: "#careers" },
];

function DropdownArrow({ isOpen }) {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180" : ""
                }`}
        >
            <path
                d="M5 8L12 16L19 8H5Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="currentColor"
            />
        </svg>
    );
}

export default function Navbar() {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setOpenDropdown(null);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setOpenDropdown(null);
                setMobileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const toggleDropdown = (label) => {
        setOpenDropdown((prev) => (prev === label ? null : label));
    };

    return (
        <header
            ref={navRef}
            style={{
                background: "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(19.65px)",
                WebkitBackdropFilter: "blur(19.65px)",
                borderRadius: "0px",
            }}
            className="sticky top-0 left-0 z-50 w-full border-b border-black/5 font-sans antialiased"
        >
            <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-6 lg:px-[56px] xl:px-[96px]">
                {/* Left: Brand Logo */}
                <a
                    href="#home"
                    aria-label="Error Makes Clever Home"
                    className="inline-flex h-[58px] w-auto shrink-0 items-center justify-center"
                >
                    <img
                        src={logo}
                        alt="Error Makes Clever"
                        className="h-[58px] w-auto object-contain"
                    />
                </a>

                {/* Center (Desktop) / Drawer (Mobile): Primary Navigation */}
                <nav
                    aria-label="Primary Navigation"
                    className={`${mobileOpen ? "flex" : "hidden"
                        } absolute top-full right-0 left-0 flex-col items-start gap-2.5 border-b border-[#E5E7EB] bg-white px-6 py-4 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-5 xl:gap-7 lg:border-none lg:bg-transparent lg:p-0 lg:shadow-none`}
                >
                    {navItems.map((item) => (
                        <div key={item.label} className="relative w-full lg:w-auto">
                            {item.dropdown ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => toggleDropdown(item.label)}
                                        aria-expanded={openDropdown === item.label}
                                        className="inline-flex w-full cursor-pointer items-center justify-between gap-2 py-1.5 text-[18px] leading-[24px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#1F2937] transition-colors hover:text-[#0F172A] xl:text-[19px] xl:leading-[26px] lg:w-auto lg:justify-center"
                                    >
                                        <span>{item.label}</span>
                                        <DropdownArrow isOpen={openDropdown === item.label} />
                                    </button>

                                    {openDropdown === item.label && (
                                        <div
                                            role="menu"
                                            className="mt-1 flex flex-col gap-1 pl-3 lg:absolute lg:top-full lg:left-1/2 lg:mt-2.5 lg:min-w-[275px] lg:-translate-x-1/2 lg:rounded-[8px] lg:border lg:border-[#E5E7EB] lg:bg-white lg:p-2 lg:shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)]"
                                        >
                                            {item.dropdown.map((subItem) => (
                                                <a
                                                    key={subItem.label}
                                                    href={subItem.href}
                                                    role="menuitem"
                                                    onClick={() => {
                                                        setOpenDropdown(null);
                                                        setMobileOpen(false);
                                                    }}
                                                    className="rounded-[6px] px-3.5 py-2.5 text-[17px] leading-[24px] font-normal whitespace-nowrap text-[#374151] transition-colors hover:bg-[#F9FAFB] hover:text-[#111827]"
                                                >
                                                    {subItem.label}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <a
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1.5 text-[18px] leading-[24px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#1F2937] transition-colors hover:text-[#0F172A] xl:text-[19px] xl:leading-[26px]"
                                >
                                    {item.label}
                                </a>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Right: Login Button + Mobile Toggle */}
                <div className="flex shrink-0 items-center gap-3">
                    <button
                        type="button"
                        style={{
                            background: "linear-gradient(180deg, #344761 0%, #1B2432 100%)",
                            borderColor: "#5B6B80",
                            boxShadow: "0 4px 10px rgba(15, 23, 42, 0.22)",
                        }}
                        className="inline-flex h-[48px] min-w-[136px] cursor-pointer items-center justify-center rounded-[8px] border px-7 text-center text-[18px] leading-none font-medium whitespace-nowrap text-white transition-all duration-150 hover:brightness-110 active:translate-y-[0.5px]"
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle Navigation Menu"
                        aria-expanded={mobileOpen}
                        className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E5E7EB] px-3.5 text-lg text-[#111827] transition-colors hover:bg-[#F9FAFB] lg:hidden"
                    >
                        {mobileOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>
        </header>
    );
}